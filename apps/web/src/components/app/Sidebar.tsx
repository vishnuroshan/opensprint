"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/data";

interface SidebarProps {
  activeProject: string;
  onSelectProject: (id: string) => void;
}

interface NavItemProps {
  icon: string;
  label: string;
  n?: string;
  active?: boolean;
  onClick?: () => void;
}

function SidebarIcon({ name }: { name: string }) {
  const props = {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: { flex: "none" as const, opacity: 0.85 },
  };
  switch (name) {
    case "inbox":
      return <svg {...props}><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>;
    case "user":
      return <svg {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    case "play":
      return <svg {...props}><polygon points="6 4 20 12 6 20 6 4"/></svg>;
    case "archive":
      return <svg {...props}><rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>;
    case "cube":
      return <svg {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>;
    case "book":
      return <svg {...props}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
    case "globe":
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    case "users":
      return <svg {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    default:
      return null;
  }
}

function NavItem({ icon, label, n, active = false, onClick }: NavItemProps) {
  const [hover, setHover] = useState(false);
  const bg = active ? "var(--bg-selected)" : hover ? "var(--bg-hover)" : "transparent";
  const color = active ? "var(--fg)" : "var(--fg-muted)";

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        cursor: "pointer",
        padding: active ? "5px 8px 5px 6px" : "5px 8px",
        borderRadius: 5,
        fontSize: 13,
        lineHeight: 1.3,
        color,
        background: bg,
        borderLeft: active ? "2px solid var(--brand-terracotta)" : "2px solid transparent",
        fontWeight: active ? 500 : 400,
      }}
    >
      <SidebarIcon name={icon} />
      <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
      {n && <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--fg-subtle)" }}>{n}</span>}
    </div>
  );
}

export default function Sidebar({ activeProject, onSelectProject }: SidebarProps) {
  return (
    <aside
      style={{
        width: 240,
        flex: "none",
        borderRight: "1px solid var(--border)",
        background: "var(--bg-panel)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      {/* workspace switcher */}
      <div style={{ padding: "12px 12px 8px", display: "flex", alignItems: "center", gap: 8 }}>
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: 6,
            background: "var(--brand-ink)",
            color: "var(--brand-paper)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontSize: 14,
            fontWeight: 400,
            letterSpacing: "-0.04em",
            paddingRight: 1,
          }}
        >
          os
        </span>
        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--fg)" }}>opensprint</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginLeft: "auto", color: "var(--fg-subtle)" }}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>

      {/* search bar */}
      <div style={{ padding: "4px 10px 10px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "var(--bg)",
            border: "1px solid var(--border)",
            borderRadius: 6,
            padding: "5px 8px",
            fontSize: 12.5,
            color: "var(--fg-subtle)",
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
          </svg>
          <span style={{ flex: 1 }}>jump to anything</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5 }}>⌘K</span>
        </div>
      </div>

      <nav style={{ padding: "0 6px", display: "flex", flexDirection: "column", gap: 1 }}>
        <NavItem icon="inbox"   label="inbox"     n="3" />
        <NavItem icon="user"    label="my issues" n="12" />
        <NavItem icon="play"    label="active" />
        <NavItem icon="archive" label="archive" />
      </nav>

      <div
        style={{
          marginTop: 14,
          padding: "0 12px 4px",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--fg-subtle)",
        }}
      >
        projects
      </div>
      <nav style={{ padding: "0 6px", display: "flex", flexDirection: "column", gap: 1 }}>
        {PROJECTS.map((p) => (
          <NavItem
            key={p.id}
            icon={p.icon}
            label={p.name}
            active={p.id === activeProject}
            onClick={() => onSelectProject(p.id)}
          />
        ))}
      </nav>

      <div
        style={{
          marginTop: 14,
          padding: "0 12px 4px",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--fg-subtle)",
        }}
      >
        teams
      </div>
      <nav style={{ padding: "0 6px", display: "flex", flexDirection: "column", gap: 1 }}>
        <NavItem icon="users" label="engineering" />
        <NavItem icon="users" label="design" />
      </nav>

      {/* footer / user */}
      <div
        style={{
          marginTop: "auto",
          padding: "8px 10px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: 999,
            background: "#C2522D",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 600,
          }}
        >
          jl
        </span>
        <span style={{ fontSize: 12.5, color: "var(--fg)" }}>jamie lee</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginLeft: "auto", color: "var(--fg-subtle)" }}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15 1.65 1.65 0 0 0 3.09 14H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9 1.65 1.65 0 0 0 4.27 7.18l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6 1.65 1.65 0 0 0 10 3.09V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09A1.65 1.65 0 0 0 19.4 15z" />
        </svg>
      </div>
    </aside>
  );
}
