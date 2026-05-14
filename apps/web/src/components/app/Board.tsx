"use client";

import { useState, useRef } from "react";
import IssueCard, { type IssueCardIssue } from "./IssueCard";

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

interface BoardProps {
  board: BoardData | null;
  loading: boolean;
  activeProjectId: string | null;
  onRefetch: () => void;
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

export default function Board({ board, loading, activeProjectId, onRefetch }: BoardProps) {
  const [columnMenu, setColumnMenu] = useState<ColumnMenuState | null>(null);
  const [quickCreate, setQuickCreate] = useState<QuickCreateState | null>(null);
  const [addColumn, setAddColumn] = useState<AddColumnState>({ active: false, value: "" });
  const renameRef = useRef<HTMLInputElement>(null);
  const quickCreateRef = useRef<HTMLInputElement>(null);
  const addColRef = useRef<HTMLInputElement>(null);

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
    if (!name.trim() || !board) return;
    setAddColumn({ active: false, value: "" });
    await fetch(`/api/boards/${board.id}/columns`, {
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

  if (!board) {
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
      {board.columns.map((col) => {
        const isMenuOpen = columnMenu?.columnId === col.id;
        const isRenaming = isMenuOpen && columnMenu.mode === "rename";
        const isQuickCreating = quickCreate?.columnId === col.id;

        return (
          <div
            key={col.id}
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
            }}
          >
            {/* Column header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 2px",
                position: "relative",
              }}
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
                {col.name}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  color: "var(--fg-subtle)",
                }}
              >
                {col.issues.length}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (isMenuOpen) {
                    setColumnMenu(null);
                  } else {
                    setColumnMenu({ columnId: col.id, mode: "menu", renameValue: col.name });
                  }
                }}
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
                      setColumnMenu({ columnId: col.id, mode: "rename", renameValue: col.name })
                    }
                    style={menuItemStyle}
                  >
                    rename
                  </button>
                  <button
                    onClick={() => void handleDeleteColumn(col.id)}
                    style={{ ...menuItemStyle, color: "var(--danger)" }}
                  >
                    delete
                  </button>
                </div>
              )}

              {isRenaming && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  style={{ position: "absolute", top: "100%", right: 0, zIndex: 10 }}
                >
                  <input
                    ref={renameRef}
                    autoFocus
                    value={columnMenu.renameValue}
                    onChange={(e) =>
                      setColumnMenu((prev) =>
                        prev ? { ...prev, renameValue: e.target.value } : null
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") void handleRenameColumn(col.id, columnMenu.renameValue);
                      if (e.key === "Escape") setColumnMenu(null);
                    }}
                    onBlur={() => void handleRenameColumn(col.id, columnMenu.renameValue)}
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
              {col.issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} onClick={() => {}} />
              ))}
              {col.issues.length === 0 && (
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
                ref={quickCreateRef}
                autoFocus
                placeholder="issue title…"
                value={quickCreate.value}
                onChange={(e) =>
                  setQuickCreate((prev) => (prev ? { ...prev, value: e.target.value } : null))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") void handleQuickCreate(col.id, quickCreate.value);
                  if (e.key === "Escape") setQuickCreate(null);
                }}
                onBlur={() => {
                  if (quickCreate.value.trim()) {
                    void handleQuickCreate(col.id, quickCreate.value);
                  } else {
                    setQuickCreate(null);
                  }
                }}
                style={inlineInputStyle}
              />
            ) : (
              <button
                onClick={() => setQuickCreate({ columnId: col.id, value: "" })}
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
      })}

      {/* Add column */}
      <div style={{ width: 280, flexShrink: 0 }}>
        {addColumn.active ? (
          <input
            ref={addColRef}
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
            style={{ ...inlineInputStyle, width: "100%", boxSizing: "border-box" }}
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
  );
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
