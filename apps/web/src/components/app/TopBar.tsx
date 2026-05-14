"use client";

import { useState } from "react";
import { useAppContext } from "@/app/(app)/app-context";

interface TopBarProps {
  onPaletteOpen: () => void;
  onNew: () => void;
}

function Chip({ children }: { children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "var(--bg-hover)" : "transparent",
        border: "1px dashed var(--border-strong)",
        borderRadius: 5,
        padding: "3px 8px",
        fontSize: 11.5,
        color: "var(--fg-muted)",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
      }}
    >
      <span style={{ color: "var(--fg-subtle)" }}>+</span>
      {children}
    </button>
  );
}

export default function TopBar({ onPaletteOpen, onNew }: TopBarProps) {
  const { activeWorkspace, activeProject } = useAppContext();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 16px",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
      }}
    >
      {/* breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {activeWorkspace && (
          <span style={{ fontSize: 13, color: "var(--fg-muted)", fontWeight: 400 }}>
            {activeWorkspace.name}
          </span>
        )}
        {activeWorkspace && activeProject && (
          <span style={{ fontSize: 13, color: "var(--fg-subtle)" }}>/</span>
        )}
        {activeProject && (
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>
            {activeProject.name}
          </span>
        )}
        {!activeWorkspace && !activeProject && (
          <h2 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "var(--fg)" }}>board</h2>
        )}
      </div>

      <Chip>filter</Chip>
      <Chip>group: status</Chip>
      <Chip>sort: priority</Chip>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
        <button
          onClick={onPaletteOpen}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            padding: "4px 8px 4px 10px",
            borderRadius: 6,
            cursor: "pointer",
            color: "var(--fg-muted)",
            fontSize: 12.5,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
          <span>find or run a command</span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10.5,
              color: "var(--fg-subtle)",
              borderLeft: "1px solid var(--border)",
              paddingLeft: 8,
              marginLeft: 4,
            }}
          >
            ⌘K
          </span>
        </button>
        <button
          onClick={onNew}
          style={{
            background: "var(--brand-terracotta)",
            color: "#fff",
            border: "1px solid #A8421F",
            padding: "5px 10px",
            borderRadius: 6,
            fontSize: 12.5,
            fontWeight: 500,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          new
        </button>
      </div>
    </div>
  );
}
