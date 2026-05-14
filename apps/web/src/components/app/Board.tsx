"use client";

import { STATUSES, type Issue, type StatusKey } from "@/lib/data";
import IssueCard from "./IssueCard";

interface BoardProps {
  issues: Issue[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
}

const COLS: { id: StatusKey; label: string }[] = [
  { id: "todo",    label: "todo" },
  { id: "prog",    label: "in progress" },
  { id: "review",  label: "in review" },
  { id: "done",    label: "done" },
  { id: "blocked", label: "blocked" },
];

export default function Board({ issues, selectedId, onSelect, onNew }: BoardProps) {
  return (
    <div
      style={{
        flex: 1,
        minHeight: 0,
        overflow: "auto",
        padding: 14,
        display: "grid",
        gridTemplateColumns: "repeat(5, minmax(220px, 1fr))",
        gap: 12,
        background: "var(--bg)",
      }}
    >
      {COLS.map((c) => {
        const colIssues = issues.filter((i) => i.status === c.id);
        const st = STATUSES[c.id];
        return (
          <div
            key={c.id}
            style={{
              background: "var(--bg-panel)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              padding: 10,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              minHeight: 0,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "var(--font-mono)",
                fontSize: 10.5,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "var(--fg-muted)",
                padding: "0 2px",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: 999, background: st.dot, display: "inline-block" }} />
              <span>{c.label}</span>
              <span style={{ color: "var(--fg-subtle)", marginLeft: 4 }}>{colIssues.length}</span>
              {c.id === "todo" && (
                <button
                  onClick={onNew}
                  title="new issue · c"
                  style={{
                    marginLeft: "auto",
                    background: "transparent",
                    border: 0,
                    cursor: "pointer",
                    color: "var(--fg-subtle)",
                    padding: 2,
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {colIssues.map((i) => (
                <IssueCard
                  key={i.id}
                  issue={i}
                  selected={i.id === selectedId}
                  onClick={() => onSelect(i.id)}
                />
              ))}
              {colIssues.length === 0 && (
                <div style={{ fontSize: 11.5, color: "var(--fg-subtle)", textAlign: "center", padding: "14px 0" }}>
                  nothing here
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
