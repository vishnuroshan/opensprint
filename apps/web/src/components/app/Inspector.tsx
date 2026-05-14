"use client";

import { STATUSES, LABELS, PEOPLE, type Issue, type StatusKey } from "@/lib/data";

interface InspectorProps {
  issue: Issue | null;
  onClose: () => void;
  onStatusChange: (status: StatusKey) => void;
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          width: 80,
          flex: "none",
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          color: "var(--fg-subtle)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </span>
      <span>{children}</span>
    </div>
  );
}

function ActivityItem({ who, text }: { who: string; text: React.ReactNode }) {
  const p = PEOPLE.find((x) => x.id === who);
  if (!p) return null;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 8,
        fontSize: 12.5,
        color: "var(--fg-muted)",
        lineHeight: 1.55,
      }}
    >
      <span
        style={{
          width: 16,
          height: 16,
          borderRadius: 999,
          background: p.color,
          color: "#fff",
          fontSize: 9,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 600,
          transform: "translateY(2px)",
          flex: "none",
        }}
      >
        {p.id}
      </span>
      <span>
        <b style={{ color: "var(--fg)", fontWeight: 500 }}>{p.name}</b> {text}
      </span>
    </div>
  );
}

export default function Inspector({ issue, onClose, onStatusChange }: InspectorProps) {
  if (!issue) return null;

  const st = STATUSES[issue.status];
  const lab = LABELS[issue.label];
  const person = PEOPLE.find((p) => p.id === issue.who);

  return (
    <aside
      style={{
        width: 380,
        flex: "none",
        borderLeft: "1px solid var(--border)",
        background: "var(--bg-panel)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 14px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--fg-muted)" }}>{issue.id}</span>
        <span style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          {(["link", "more", "close"] as const).map((k) => (
            <button
              key={k}
              onClick={k === "close" ? onClose : undefined}
              style={{
                width: 24,
                height: 24,
                border: 0,
                background: "transparent",
                cursor: "pointer",
                color: "var(--fg-muted)",
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {k === "link" && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07L11.76 5.18" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.7" />
                </svg>
              )}
              {k === "more" && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
                </svg>
              )}
              {k === "close" && (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              )}
            </button>
          ))}
        </span>
      </div>

      <div
        style={{
          flex: 1,
          overflow: "auto",
          padding: "16px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <h1 style={{ margin: 0, fontSize: 19, fontWeight: 600, lineHeight: 1.3, color: "var(--fg)" }}>
          {issue.title}
        </h1>

        {/* status switcher */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {(Object.entries(STATUSES) as [StatusKey, typeof STATUSES[StatusKey]][]).map(([k, s]) => {
            const active = k === issue.status;
            return (
              <button
                key={k}
                onClick={() => onStatusChange(k)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  background: active ? s.bg : "var(--bg)",
                  color: active ? s.fg : "var(--fg-muted)",
                  border: `1px solid ${active ? s.bg : "var(--border)"}`,
                  borderRadius: 4,
                  padding: "3px 8px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                }}
              >
                <span style={{ width: 5, height: 5, borderRadius: 999, background: s.dot, display: "inline-block" }} />
                {s.label}
              </button>
            );
          })}
        </div>

        <FieldRow label="assignee">
          {person ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  background: person.color,
                  color: "#fff",
                  fontSize: 9.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                }}
              >
                {person.id}
              </span>
              <span style={{ fontSize: 13, color: "var(--fg)" }}>{person.name}</span>
            </span>
          ) : (
            <span style={{ fontSize: 13, color: "var(--fg-subtle)" }}>unassigned</span>
          )}
        </FieldRow>

        <FieldRow label="priority">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg)", textTransform: "uppercase" }}>
            {issue.priority}
          </span>
        </FieldRow>

        <FieldRow label="labels">
          {lab && (
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                background: lab.bg,
                color: lab.fg,
                padding: "1px 7px",
                borderRadius: 3,
              }}
            >
              {issue.label}
            </span>
          )}
        </FieldRow>

        <FieldRow label="updated">
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--fg-muted)" }}>{issue.updated} ago</span>
        </FieldRow>

        <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "4px 0" }} />

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--fg-subtle)",
          }}
        >
          description
        </div>
        <div style={{ fontSize: 13.5, color: "var(--fg)", lineHeight: 1.55 }}>
          <p style={{ margin: "0 0 10px" }}>
            current behaviour: the palette ranks results purely by token overlap. that buries the
            most likely match — the one whose prefix matches what the user just typed.
          </p>
          <p style={{ margin: "0 0 10px", color: "var(--fg-muted)" }}>
            proposal: give prefix matches a weight of <code>2.4×</code>, exact word-start a weight of <code>1.7×</code>,
            and keep substring scoring as is.
          </p>
        </div>

        <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "4px 0" }} />

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "var(--fg-subtle)",
          }}
        >
          activity
        </div>
        <ActivityItem who="ki" text="opened this 3 days ago" />
        <ActivityItem who="jl" text="assigned this to themselves · 2 days ago" />
        <ActivityItem who="mt" text={<>moved to <code>in progress</code> · 20 minutes ago</>} />
      </div>
    </aside>
  );
}
