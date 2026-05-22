"use client";

import { useState } from "react";

export interface IssueCardIssue {
  id: string;
  number: number;
  title: string;
  priority: "P1" | "P2" | "P3";
  order: number;
  dueDate: string | null;
  assignee: { name: string; avatarColor: string } | null;
  labels: Array<{ label: { name: string; color: string } }>;
}

interface IssueCardProps {
  issue: IssueCardIssue;
  onClick: () => void;
}

const PRIORITY_COLORS: Record<string, { bg: string; fg: string }> = {
  P1: { bg: "var(--danger-bg)", fg: "var(--danger)" },
  P2: { bg: "var(--warning-bg)", fg: "var(--warning)" },
  P3: { bg: "var(--bg-sunken)", fg: "var(--fg-muted)" },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function isPastDue(dueDate: string): boolean {
  return new Date(dueDate) < new Date(new Date().toDateString());
}

export default function IssueCard({ issue, onClick }: IssueCardProps) {
  const [hover, setHover] = useState(false);
  const priority = PRIORITY_COLORS[issue.priority] ?? PRIORITY_COLORS.P3;

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--bg-elevated)",
        border: `1px solid ${hover ? "var(--border-strong)" : "var(--border)"}`,
        borderRadius: 8,
        padding: "9px 11px",
        display: "flex",
        flexDirection: "column",
        gap: 7,
        cursor: "pointer",
        transition: "border-color 120ms var(--ease-out)",
        boxShadow: "var(--shadow-1)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-muted)" }}>
          #{issue.number}
        </span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            background: priority.bg,
            color: priority.fg,
            padding: "1px 5px",
            borderRadius: 3,
          }}
        >
          {issue.priority}
        </span>
        {issue.dueDate && (
          <span
            style={{
              marginLeft: "auto",
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: isPastDue(issue.dueDate) ? "var(--danger)" : "var(--fg-subtle)",
              background: isPastDue(issue.dueDate) ? "var(--danger-bg)" : "var(--bg-sunken)",
              padding: "1px 5px",
              borderRadius: 3,
            }}
          >
            {new Date(issue.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        )}
        {issue.assignee && (
          <span
            style={{
              marginLeft: issue.dueDate ? 4 : "auto",
              width: 18,
              height: 18,
              borderRadius: 999,
              background: issue.assignee.avatarColor,
              color: "#fff",
              fontSize: 9.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 600,
              flexShrink: 0,
            }}
          >
            {getInitials(issue.assignee.name)}
          </span>
        )}
      </div>

      <div style={{ fontSize: 13, lineHeight: 1.4, color: "var(--fg)" }}>{issue.title}</div>

      {issue.labels.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {issue.labels.map(({ label }) => (
            <span
              key={label.name}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 10,
                background: label.color + "22",
                color: label.color,
                padding: "1px 6px",
                borderRadius: 3,
                border: `1px solid ${label.color}44`,
              }}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
