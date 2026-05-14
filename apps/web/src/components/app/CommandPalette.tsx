"use client";

import { useState, useEffect, useRef } from "react";
import { SEED_ISSUES } from "@/lib/data";
import { useTheme } from "@/components/ThemeProvider";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onJump: (id: string) => void;
}

interface CmdItem {
  kind: "cmd";
  icon: string;
  label: string;
  kb: string;
}

interface IssueItem {
  kind: "issue";
  id: string;
  title: string;
}

type PaletteItem = CmdItem | IssueItem;

const COMMANDS: CmdItem[] = [
  { kind: "cmd", icon: "plus",  label: "new issue",         kb: "c" },
  { kind: "cmd", icon: "user",  label: "assign to me",      kb: "⇧A" },
  { kind: "cmd", icon: "check", label: "mark as done",      kb: "⌘⏎" },
  { kind: "cmd", icon: "box",   label: "change status…",    kb: "s" },
  { kind: "cmd", icon: "theme", label: "toggle dark theme", kb: "⌘⇧L" },
];

function CmdIcon({ name }: { name: string }) {
  const p = {
    width: 14, height: 14, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.5,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    style: { color: "var(--fg-muted)", flex: "none" as const },
  };
  if (name === "plus")  return <svg {...p}><path d="M12 5v14M5 12h14"/></svg>;
  if (name === "user")  return <svg {...p}><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2"/></svg>;
  if (name === "check") return <svg {...p}><polyline points="20 6 9 17 4 12"/></svg>;
  if (name === "box")   return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/></svg>;
  if (name === "theme") return <svg {...p}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>;
  return null;
}

function Row({
  item, selected, onClick, onMouseEnter,
}: {
  item: PaletteItem;
  selected: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
}) {
  const isIssue = item.kind === "issue";
  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "6px 14px",
        cursor: "pointer",
        background: selected ? "var(--bg-selected)" : "transparent",
        color: "var(--fg)",
      }}
    >
      {isIssue ? (
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            background: "var(--bg-sunken)",
            padding: "1px 7px",
            borderRadius: 3,
            color: "var(--fg-muted)",
            flex: "none",
          }}
        >
          {item.id}
        </span>
      ) : (
        <CmdIcon name={(item as CmdItem).icon} />
      )}
      <span
        style={{
          flex: 1,
          fontSize: 13.5,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {isIssue ? item.title : (item as CmdItem).label}
      </span>
      {!isIssue && (item as CmdItem).kb && (
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-subtle)" }}>
          {(item as CmdItem).kb}
        </span>
      )}
    </div>
  );
}

export default function CommandPalette({ open, onClose, onJump }: CommandPaletteProps) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toggleTheme } = useTheme();

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const issueItems: IssueItem[] = SEED_ISSUES.map((i) => ({ kind: "issue", id: i.id, title: i.title }));
  const filtered: PaletteItem[] = q.trim()
    ? [...COMMANDS, ...issueItems]
        .filter((x) => {
          const text = x.kind === "cmd" ? x.label : x.title;
          return (
            text.toLowerCase().includes(q.toLowerCase()) ||
            (x.kind === "issue" && x.id.toLowerCase().includes(q.toLowerCase()))
          );
        })
        .slice(0, 8)
    : COMMANDS;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { onClose(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp")   { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    if (e.key === "Enter") {
      const it = filtered[sel];
      if (it?.kind === "issue") onJump(it.id);
      if (it?.kind === "cmd" && it.label === "toggle dark theme") toggleTheme();
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(26,23,20,0.35)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingTop: 88,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 600,
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "var(--shadow-4)",
          animation: "cpfade 180ms cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 14px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: "var(--fg-subtle)" }}>
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={onKey}
            placeholder="type a command or search issues…"
            style={{
              flex: 1,
              border: 0,
              outline: "none",
              background: "transparent",
              fontFamily: "var(--font-mono)",
              fontSize: 14,
              color: "var(--fg)",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              color: "var(--fg-subtle)",
              padding: "2px 6px",
              border: "1px solid var(--border)",
              borderRadius: 4,
            }}
          >
            esc
          </span>
        </div>

        <div style={{ maxHeight: 360, overflow: "auto", padding: "4px 0 8px" }}>
          {filtered.length === 0 && (
            <div style={{ padding: "24px 16px", textAlign: "center", fontSize: 13, color: "var(--fg-subtle)" }}>
              no matches
            </div>
          )}
          {filtered.map((x, i) => (
            <Row
              key={(x.kind === "issue" ? x.id : x.label) + i}
              item={x}
              selected={i === sel}
              onMouseEnter={() => setSel(i)}
              onClick={() => {
                if (x.kind === "issue") onJump(x.id);
                if (x.kind === "cmd" && x.label === "toggle dark theme") toggleTheme();
                onClose();
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "7px 14px",
            borderTop: "1px solid var(--border)",
            background: "var(--bg-panel)",
            fontFamily: "var(--font-mono)",
            fontSize: 10.5,
            color: "var(--fg-subtle)",
          }}
        >
          <span>↑↓ navigate</span><span>·</span>
          <span>⏎ select</span><span>·</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
