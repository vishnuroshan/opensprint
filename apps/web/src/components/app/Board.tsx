"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
  type DragStartEvent,
  type DragOverEvent,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, horizontalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import IssueCard, { type IssueCardIssue } from "./IssueCard";
import SortableColumn from "./SortableColumn";

export interface BoardColumn {
  id: string;
  name: string;
  order: number;
  issues: IssueCardIssue[];
}

export interface BoardData {
  id: string;
  name: string;
  projectId: string;
  columns: BoardColumn[];
}

interface ActiveDrag {
  type: "card" | "column";
  id: string;
  data: IssueCardIssue | BoardColumn;
}

interface ColumnMenuState {
  columnId: string;
  mode: "menu" | "rename";
  renameValue: string;
}

interface QuickCreateState {
  columnId: string;
  value: string;
}

interface AddColumnState {
  active: boolean;
  value: string;
}

interface BoardProps {
  board: BoardData | null;
  loading: boolean;
  activeProjectId: string | null;
  onRefetch: () => void;
  onIssueClick: (issueId: string) => void;
}

function computeOrder(issues: IssueCardIssue[], afterIndex: number): number {
  const prev = issues[afterIndex - 1]?.order as number | undefined;
  const next = issues[afterIndex]?.order as number | undefined;
  if (prev === undefined && next === undefined) return 1;
  if (prev === undefined) return (next as number) / 2;
  if (next === undefined) return (prev as number) + 1;
  return (prev + next) / 2;
}

export default function Board({
  board,
  loading,
  activeProjectId,
  onRefetch,
  onIssueClick,
}: BoardProps) {
  const [localBoard, setLocalBoard] = useState<BoardData | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [columnMenu, setColumnMenu] = useState<ColumnMenuState | null>(null);
  const [quickCreate, setQuickCreate] = useState<QuickCreateState | null>(null);
  const [addColumn, setAddColumn] = useState<AddColumnState>({ active: false, value: "" });

  const displayBoard = localBoard ?? board;

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function handleDragStart(event: DragStartEvent) {
    const { active } = event;
    const data = active.data.current as { type: "card" | "column"; columnId?: string; issue?: IssueCardIssue; column?: BoardColumn };
    setLocalBoard(board);
    if (data.type === "card") {
      setActiveDrag({ type: "card", id: String(active.id), data: data.issue! });
    } else {
      const col = (localBoard ?? board)?.columns.find((c) => c.id === active.id);
      if (col) setActiveDrag({ type: "column", id: String(active.id), data: col });
    }
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeData = active.data.current as { type: "card" | "column" };
    if (activeData.type !== "card") return;

    const activeId = String(active.id);
    const overId = String(over.id);

    setLocalBoard((prev) => {
      if (!prev) return prev;

      // Find the card's current column from live state — not from drag-start data
      const activeColIdx = prev.columns.findIndex((c) => c.issues.some((i) => i.id === activeId));
      if (activeColIdx === -1) return prev;

      // Target column: over.id is either a column id or a card id
      const targetColIdx =
        prev.columns.findIndex((c) => c.id === overId) !== -1
          ? prev.columns.findIndex((c) => c.id === overId)
          : prev.columns.findIndex((c) => c.issues.some((i) => i.id === overId));

      if (targetColIdx === -1 || activeColIdx === targetColIdx) return prev;

      const issue = prev.columns[activeColIdx].issues.find((i) => i.id === activeId)!;
      const overCardIdx = prev.columns[targetColIdx].issues.findIndex((i) => i.id === overId);
      const insertIdx = overCardIdx !== -1 ? overCardIdx : prev.columns[targetColIdx].issues.length;

      return {
        ...prev,
        columns: prev.columns.map((col, idx) => {
          if (idx === activeColIdx) return { ...col, issues: col.issues.filter((i) => i.id !== activeId) };
          if (idx === targetColIdx) {
            const newIssues = [...col.issues];
            newIssues.splice(insertIdx, 0, issue);
            return { ...col, issues: newIssues };
          }
          return col;
        }),
      };
    });
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveDrag(null);
    if (!over || !localBoard) {
      setLocalBoard(null);
      return;
    }

    const snapshot = board;
    const activeData = active.data.current as { type: "card" | "column"; columnId?: string };

    if (activeData.type === "column") {
      const oldIdx = localBoard.columns.findIndex((c) => c.id === String(active.id));
      const newIdx = localBoard.columns.findIndex((c) => c.id === String(over.id));
      if (oldIdx === newIdx) { setLocalBoard(null); return; }

      const reordered = arrayMove(localBoard.columns, oldIdx, newIdx);
      setLocalBoard({ ...localBoard, columns: reordered });

      try {
        const res = await fetch(`/api/boards/${localBoard.id}/columns/reorder`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ columnIds: reordered.map((c) => c.id) }),
        });
        if (!res.ok) throw new Error("reorder failed");
      } catch {
        alert("Failed to reorder columns. Reverting.");
        setLocalBoard(snapshot);
      }
      return;
    }

    // Card drop — find the card's final column from live localBoard state
    const activeId = String(active.id);
    const targetCol = localBoard.columns.find((c) => c.issues.some((i) => i.id === activeId));
    if (!targetCol) { setLocalBoard(null); return; }

    const dropIdx = targetCol.issues.findIndex((i) => i.id === activeId);
    const order = computeOrder(targetCol.issues, dropIdx);

    try {
      const res = await fetch(`/api/issues/${activeId}/move`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ columnId: targetCol.id, order }),
      });
      if (!res.ok) throw new Error("move failed");
      onRefetch();
    } catch {
      alert("Failed to move card. Reverting.");
      setLocalBoard(snapshot);
      return;
    }
    setLocalBoard(null);
  }

  async function handleRenameColumn(columnId: string, name: string) {
    if (!name.trim()) return;
    await fetch(`/api/columns/${columnId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() }),
    });
    onRefetch();
    setColumnMenu(null);
  }

  async function handleDeleteColumn(columnId: string) {
    setColumnMenu(null);
    await fetch(`/api/columns/${columnId}`, { method: "DELETE" });
    onRefetch();
  }

  async function handleQuickCreate(columnId: string, title: string) {
    if (!title.trim() || !activeProjectId) return;
    setQuickCreate(null);
    await fetch(`/api/projects/${activeProjectId}/issues`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim(), columnId }),
    });
    onRefetch();
  }

  async function handleAddColumn(name: string) {
    if (!name.trim() || !displayBoard) return;
    setAddColumn({ active: false, value: "" });
    await fetch(`/api/boards/${displayBoard.id}/columns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() }),
    });
    onRefetch();
  }

  if (loading) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--fg-subtle)",
          fontSize: 13,
          fontFamily: "var(--font-mono)",
        }}
      >
        loading…
      </div>
    );
  }

  if (!displayBoard) {
    return (
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--fg-subtle)",
          fontSize: 13,
        }}
      >
        {activeProjectId ? "failed to load board" : "select a project"}
      </div>
    );
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        style={{
          flex: 1,
          minHeight: 0,
          overflowX: "auto",
          overflowY: "hidden",
          padding: 14,
          display: "flex",
          flexDirection: "row",
          gap: 12,
          background: "var(--bg)",
        }}
        onClick={() => setColumnMenu(null)}
      >
        <SortableContext
          items={displayBoard.columns.map((c) => c.id)}
          strategy={horizontalListSortingStrategy}
        >
          {displayBoard.columns.map((col) => (
            <SortableColumn
              key={col.id}
              column={col}
              columnMenu={columnMenu}
              setColumnMenu={setColumnMenu}
              onRename={(id, name) => void handleRenameColumn(id, name)}
              onDelete={(id) => void handleDeleteColumn(id)}
              isQuickCreating={quickCreate?.columnId === col.id}
              quickCreateValue={quickCreate?.columnId === col.id ? quickCreate.value : ""}
              onQuickCreateChange={(v) =>
                setQuickCreate((prev) => (prev ? { ...prev, value: v } : null))
              }
              onQuickCreate={(id, title) => void handleQuickCreate(id, title)}
              onQuickCreateOpen={(id) => setQuickCreate({ columnId: id, value: "" })}
              onQuickCreateCancel={() => setQuickCreate(null)}
              onIssueClick={onIssueClick}
            />
          ))}
        </SortableContext>

        {/* Add column */}
        <div style={{ width: 280, flexShrink: 0 }}>
          {addColumn.active ? (
            <input
              autoFocus
              placeholder="column name…"
              value={addColumn.value}
              onChange={(e) => setAddColumn({ active: true, value: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") void handleAddColumn(addColumn.value);
                if (e.key === "Escape") setAddColumn({ active: false, value: "" });
              }}
              onBlur={() => {
                if (addColumn.value.trim()) {
                  void handleAddColumn(addColumn.value);
                } else {
                  setAddColumn({ active: false, value: "" });
                }
              }}
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border-focus)",
                borderRadius: 6,
                padding: "5px 8px",
                fontSize: 12,
                fontFamily: "var(--font-sans)",
                color: "var(--fg)",
                outline: "none",
                width: "100%",
                boxSizing: "border-box",
              }}
            />
          ) : (
            <button
              onClick={() => setAddColumn({ active: true, value: "" })}
              style={{
                background: "transparent",
                border: "1px dashed var(--border)",
                borderRadius: 10,
                padding: "10px 14px",
                cursor: "pointer",
                color: "var(--fg-subtle)",
                fontSize: 12,
                fontFamily: "var(--font-sans)",
                width: "100%",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> add column
            </button>
          )}
        </div>
      </div>

      <DragOverlay>
        {activeDrag?.type === "card" && (
          <div style={{ opacity: 0.95, boxShadow: "0 8px 24px rgba(0,0,0,0.18)", borderRadius: 8 }}>
            <IssueCard issue={activeDrag.data as IssueCardIssue} onClick={() => {}} />
          </div>
        )}
        {activeDrag?.type === "column" && (
          <div
            style={{
              width: 280,
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-strong)",
              borderRadius: 10,
              padding: 10,
              opacity: 0.95,
              boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10.5,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "var(--fg-muted)",
              }}
            >
              {(activeDrag.data as BoardColumn).name}
            </span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
