"use client";

import { useState } from "react";
import { STATUSES, LABELS, PEOPLE, type Issue } from "@/lib/data";

interface IssueCardProps {
  issue: Issue;
  selected: boolean;
  onClick: () => void;
}

export default function IssueCard({ issue, selected, onClick }: IssueCardProps) {
  const [hover, setHover] = useState(false);
  const st = STATUSES[issue.status];
  const lab = LABELS[issue.label];
  const person = PEOPLE.find((p) => p.id === issue.who);

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: "var(--bg-elevated)",
        border: `1px solid ${selected ? "var(--brand-terracotta)" : hover ? "var(--border-strong)" : "var(--border)"}`,
        borderRadius: 8,
        padding: "9px 11px",
        display: "flex",
        flexDirection: "column",
        gap: 7,
        cursor: "pointer",
        transition: "border-color 120ms var(--ease-out)",
        boxShadow: selected ? "var(--shadow-focus)" : "var(--shadow-1)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-muted)" }}>{issue.id}</span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            color: "var(--fg-subtle)",
            textTransform: "uppercase",
            letterSpacing: "0.04em",
          }}
        >
          {issue.priority}
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            background: st.bg,
            color: st.fg,
            padding: "1px 6px",
            borderRadius: 3,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <span style={{ width: 5, height: 5, borderRadius: 999, background: st.dot, display: "inline-block" }} />
          {st.label}
        </span>
      </div>

      <div style={{ fontSize: 13, lineHeight: 1.4, color: "var(--fg)" }}>{issue.title}</div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 1 }}>
        {lab && (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              background: lab.bg,
              color: lab.fg,
              padding: "1px 6px",
              borderRadius: 3,
            }}
          >
            {issue.label}
          </span>
        )}
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-subtle)" }}>{issue.updated}</span>
        <span
          style={{
            marginLeft: "auto",
            width: 18,
            height: 18,
            borderRadius: 999,
            background: person?.color ?? "var(--border-strong)",
            color: "#fff",
            fontSize: 9.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 600,
          }}
        >
          {person?.id ?? "·"}
        </span>
      </div>
    </article>
  );
}
