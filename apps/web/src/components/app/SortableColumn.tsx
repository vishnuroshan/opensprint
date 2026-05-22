"use client";

import { useSortable } from "@dnd-kit/sortable";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import SortableCard from "./SortableCard";
import type { BoardColumn } from "./Board";

interface ColumnMenuState {
  columnId: string;
  mode: "menu" | "rename";
  renameValue: string;
}

interface SortableColumnProps {
  column: BoardColumn;
  columnMenu: ColumnMenuState | null;
  setColumnMenu: (s: ColumnMenuState | null) => void;
  onRename: (columnId: string, name: string) => void;
  onDelete: (columnId: string) => void;
  isQuickCreating: boolean;
  quickCreateValue: string;
  onQuickCreateChange: (value: string) => void;
  onQuickCreate: (columnId: string, title: string) => void;
  onQuickCreateOpen: (columnId: string) => void;
  onQuickCreateCancel: () => void;
  onIssueClick: (issueId: string) => void;
}

const menuItemStyle: React.CSSProperties = {
  background: "transparent",
  border: 0,
  cursor: "pointer",
  color: "var(--fg)",
  fontSize: 12,
  fontFamily: "var(--font-sans)",
  padding: "5px 8px",
  textAlign: "left",
  borderRadius: 4,
  width: "100%",
};

const inlineInputStyle: React.CSSProperties = {
  background: "var(--bg-elevated)",
  border: "1px solid var(--border-focus)",
  borderRadius: 6,
  padding: "5px 8px",
  fontSize: 12,
  fontFamily: "var(--font-sans)",
  color: "var(--fg)",
  outline: "none",
  width: 220,
};

export default function SortableColumn({
  column,
  columnMenu,
  setColumnMenu,
  onRename,
  onDelete,
  isQuickCreating,
  quickCreateValue,
  onQuickCreateChange,
  onQuickCreate,
  onQuickCreateOpen,
  onQuickCreateCancel,
  onIssueClick,
}: SortableColumnProps) {
  const isMenuOpen = columnMenu?.columnId === column.id;
  const isRenaming = isMenuOpen && columnMenu?.mode === "rename";

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: column.id,
    data: { type: "column" },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        width: 280,
        flexShrink: 0,
        background: "var(--bg-elevated)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        padding: 10,
        display: "flex",
        flexDirection: "column",
        gap: 8,
        minHeight: 0,
        opacity: isDragging ? 0.5 : 1,
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {/* Column header — drag handle */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          padding: "0 2px",
          position: "relative",
          cursor: "grab",
        }}
        {...attributes}
        {...listeners}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--fg-muted)",
            flex: 1,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {column.name}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "var(--fg-subtle)" }}>
          {column.issues.length}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isMenuOpen) {
              setColumnMenu(null);
            } else {
              setColumnMenu({ columnId: column.id, mode: "menu", renameValue: column.name });
            }
          }}
          onPointerDown={(e) => e.stopPropagation()}
          style={{
            background: "transparent",
            border: 0,
            cursor: "pointer",
            color: "var(--fg-subtle)",
            padding: "2px 4px",
            borderRadius: 4,
            fontSize: 14,
            lineHeight: 1,
          }}
        >
          ···
        </button>

        {isMenuOpen && !isRenaming && (
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            style={{
              position: "absolute",
              top: "100%",
              right: 0,
              zIndex: 10,
              background: "var(--bg-elevated)",
              border: "1px solid var(--border-strong)",
              borderRadius: 6,
              padding: 4,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              minWidth: 110,
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            }}
          >
            <button
              onClick={() =>
                setColumnMenu({ columnId: column.id, mode: "rename", renameValue: column.name })
              }
              style={menuItemStyle}
            >
              rename
            </button>
            <button
              onClick={() => onDelete(column.id)}
              style={{ ...menuItemStyle, color: "var(--danger)" }}
            >
              delete
            </button>
          </div>
        )}

        {isRenaming && (
          <div
            onClick={(e) => e.stopPropagation()}
            onPointerDown={(e) => e.stopPropagation()}
            style={{ position: "absolute", top: "100%", right: 0, zIndex: 10 }}
          >
            <input
              autoFocus
              value={columnMenu?.renameValue ?? ""}
              onChange={(e) =>
                setColumnMenu(
                  columnMenu ? { ...columnMenu, renameValue: e.target.value } : null
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") onRename(column.id, columnMenu?.renameValue ?? "");
                if (e.key === "Escape") setColumnMenu(null);
              }}
              onBlur={() => onRename(column.id, columnMenu?.renameValue ?? "")}
              style={inlineInputStyle}
            />
          </div>
        )}
      </div>

      {/* Issue list */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: 7,
          minHeight: 40,
        }}
      >
        <SortableContext
          items={column.issues.map((i) => i.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.issues.map((issue) => (
            <SortableCard
              key={issue.id}
              issue={issue}
              columnId={column.id}
              onClick={() => onIssueClick(issue.id)}
            />
          ))}
        </SortableContext>
        {column.issues.length === 0 && (
          <div
            style={{
              fontSize: 11.5,
              color: "var(--fg-subtle)",
              textAlign: "center",
              padding: "14px 0",
            }}
          >
            drop cards here
          </div>
        )}
      </div>

      {/* Quick create */}
      {isQuickCreating ? (
        <input
          autoFocus
          placeholder="issue title…"
          value={quickCreateValue}
          onChange={(e) => onQuickCreateChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onQuickCreate(column.id, quickCreateValue);
            if (e.key === "Escape") onQuickCreateCancel();
          }}
          onBlur={() => {
            if (quickCreateValue.trim()) {
              onQuickCreate(column.id, quickCreateValue);
            } else {
              onQuickCreateCancel();
            }
          }}
          style={inlineInputStyle}
        />
      ) : (
        <button
          onClick={() => onQuickCreateOpen(column.id)}
          onPointerDown={(e) => e.stopPropagation()}
          style={{
            background: "transparent",
            border: 0,
            cursor: "pointer",
            color: "var(--fg-subtle)",
            fontSize: 11.5,
            fontFamily: "var(--font-sans)",
            textAlign: "left",
            padding: "4px 2px",
            borderRadius: 4,
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ fontSize: 14, lineHeight: 1 }}>+</span> add card
        </button>
      )}
    </div>
  );
}
