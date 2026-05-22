"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/app/(app)/app-context";
import NotificationBell from "./NotificationBell";
import type { Workspace, Project } from "@/lib/workspace-types";

function avatarColor(name: string): string {
  const colors = ["#C2522D", "#4D6F8F", "#5D8054", "#8A5A9A", "#B78534", "#B15A86"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ChevronDown({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function CollapseIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      style={{ transition: "transform 180ms", transform: collapsed ? "rotate(180deg)" : "none" }}
    >
      <path d="M11 19l-7-7 7-7M18 5v14" />
    </svg>
  );
}

function ProjectIcon({ icon }: { icon?: string }) {
  const props = {
    width: 13,
    height: 13,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: { flex: "none" as const, opacity: 0.75 },
  };
  switch (icon) {
    case "cube":
      return <svg {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>;
    case "book":
      return <svg {...props}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>;
    case "globe":
      return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>;
    default:
      return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="3"/></svg>;
  }
}

function NewProjectModal({
  workspaceId,
  onCreated,
  onClose,
}: {
  workspaceId: string;
  onCreated: (p: Project) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/workspaces/${workspaceId}/projects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) {
        const body = (await res.json()) as { message?: string };
        setError(body.message ?? "failed");
        return;
      }
      const p = (await res.json()) as Project;
      onCreated(p);
    } catch {
      setError("network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(26,23,20,0.35)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: 340,
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: 20,
          boxShadow: "var(--shadow-4)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <p style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 500, color: "var(--fg)" }}>new project</p>
        <input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="project name"
          onKeyDown={(e) => { if (e.key === "Enter") void submit(); if (e.key === "Escape") onClose(); }}
          style={{
            width: "100%",
            boxSizing: "border-box",
            background: "var(--bg-sunken)",
            border: "1px solid var(--border)",
            borderRadius: 5,
            padding: "7px 10px",
            fontSize: 13,
            color: "var(--fg)",
            outline: "none",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "var(--brand-terracotta)")}
          onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
        />
        {error && <p style={{ fontSize: 12, color: "var(--danger)", margin: "6px 0 0" }}>{error}</p>}
        <div style={{ display: "flex", gap: 8, marginTop: 12, justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{
              background: "transparent",
              border: "1px solid var(--border)",
              borderRadius: 5,
              padding: "5px 12px",
              fontSize: 12.5,
              cursor: "pointer",
              color: "var(--fg-muted)",
            }}
          >
            cancel
          </button>
          <button
            onClick={() => void submit()}
            disabled={!name.trim() || loading}
            style={{
              background: "var(--brand-terracotta)",
              color: "#fff",
              border: "1px solid #A8421F",
              borderRadius: 5,
              padding: "5px 12px",
              fontSize: 12.5,
              fontWeight: 500,
              cursor: !name.trim() || loading ? "not-allowed" : "pointer",
              opacity: !name.trim() || loading ? 0.65 : 1,
            }}
          >
            {loading ? "creating…" : "create"}
          </button>
        </div>
      </div>
    </div>
  );
}

function NewWorkspaceInline({
  onCreated,
  onClose,
}: {
  onCreated: (w: Workspace) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/workspaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) {
        const body = (await res.json()) as { message?: string };
        setError(body.message ?? "failed");
        return;
      }
      const w = (await res.json()) as Workspace;
      onCreated(w);
    } catch {
      setError("network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "6px 8px" }}>
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="workspace name"
        onKeyDown={(e) => { if (e.key === "Enter") void submit(); if (e.key === "Escape") onClose(); }}
        style={{
          width: "100%",
          boxSizing: "border-box",
          background: "var(--bg-sunken)",
          border: "1px solid var(--border)",
          borderRadius: 5,
          padding: "5px 8px",
          fontSize: 12.5,
          color: "var(--fg)",
          outline: "none",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--brand-terracotta)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
      />
      {error && <p style={{ fontSize: 11, color: "var(--danger)", margin: "4px 0 0" }}>{error}</p>}
      <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
        <button
          onClick={onClose}
          style={{
            flex: 1,
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: 4,
            padding: "4px",
            fontSize: 11.5,
            cursor: "pointer",
            color: "var(--fg-muted)",
          }}
        >
          cancel
        </button>
        <button
          onClick={() => void submit()}
          disabled={!name.trim() || loading}
          style={{
            flex: 1,
            background: "var(--brand-terracotta)",
            color: "#fff",
            border: "1px solid #A8421F",
            borderRadius: 4,
            padding: "4px",
            fontSize: 11.5,
            fontWeight: 500,
            cursor: !name.trim() || loading ? "not-allowed" : "pointer",
            opacity: !name.trim() || loading ? 0.65 : 1,
          }}
        >
          {loading ? "…" : "create"}
        </button>
      </div>
    </div>
  );
}

export default function Sidebar() {
  const router = useRouter();
  const {
    workspaces,
    activeWorkspace,
    setActiveWorkspace,
    projects,
    activeProject,
    setActiveProject,
    reloadWorkspaces,
    reloadProjects,
    currentUser,
  } = useAppContext();

  const [collapsed, setCollapsed] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [addingWorkspace, setAddingWorkspace] = useState(false);
  const [addingProject, setAddingProject] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
        setAddingWorkspace(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/login");
  };

  const width = collapsed ? 52 : 240;

  return (
    <>
      <aside
        style={{
          width,
          flex: "none",
          borderRight: "1px solid var(--border)",
          background: "var(--bg-panel)",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
          transition: "width 200ms var(--ease-out)",
        }}
      >
        {/* workspace header */}
        <div
          style={{
            padding: "12px 10px 8px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: 24,
              height: 24,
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
              flex: "none",
            }}
          >
            {activeWorkspace ? initials(activeWorkspace.name)[0].toLowerCase() : "o"}
          </span>

          {!collapsed && (
            <>
              <button
                onClick={() => { setSwitcherOpen((v) => !v); setAddingWorkspace(false); }}
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  minWidth: 0,
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--fg)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    flex: 1,
                  }}
                >
                  {activeWorkspace?.name ?? "loading…"}
                </span>
                <span style={{ color: "var(--fg-subtle)", flex: "none" }}>
                  <ChevronDown />
                </span>
              </button>
            </>
          )}

          <button
            onClick={() => setCollapsed((v) => !v)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--fg-subtle)",
              display: "flex",
              alignItems: "center",
              padding: 2,
              flex: "none",
            }}
            title={collapsed ? "expand" : "collapse"}
          >
            <CollapseIcon collapsed={collapsed} />
          </button>
        </div>

        {/* workspace switcher dropdown */}
        {!collapsed && switcherOpen && (
          <div
            ref={switcherRef}
            style={{
              margin: "0 8px 8px",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              boxShadow: "var(--shadow-3)",
              overflow: "hidden",
            }}
          >
            {workspaces.map((w) => (
              <button
                key={w.id}
                onClick={() => {
                  setActiveWorkspace(w);
                  setSwitcherOpen(false);
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 10px",
                  background: w.id === activeWorkspace?.id ? "var(--bg-selected)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 12.5,
                  color: "var(--fg)",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  if (w.id !== activeWorkspace?.id) e.currentTarget.style.background = "var(--bg-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = w.id === activeWorkspace?.id ? "var(--bg-selected)" : "transparent";
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    background: avatarColor(w.name),
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 600,
                    flex: "none",
                  }}
                >
                  {initials(w.name)}
                </span>
                <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {w.name}
                </span>
                {w.id === activeWorkspace?.id && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </button>
            ))}

            {addingWorkspace ? (
              <NewWorkspaceInline
                onCreated={(w) => {
                  reloadWorkspaces();
                  setActiveWorkspace(w);
                  setSwitcherOpen(false);
                  setAddingWorkspace(false);
                }}
                onClose={() => setAddingWorkspace(false)}
              />
            ) : (
              <button
                onClick={() => setAddingWorkspace(true)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 10px",
                  background: "transparent",
                  border: "none",
                  borderTop: "1px solid var(--border)",
                  cursor: "pointer",
                  fontSize: 12,
                  color: "var(--fg-muted)",
                }}
              >
                <PlusIcon />
                new workspace
              </button>
            )}
          </div>
        )}

        {/* projects section */}
        {!collapsed && (
          <>
            <div
              style={{
                padding: "4px 14px 4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--fg-subtle)",
                }}
              >
                projects
              </span>
              <button
                onClick={() => setAddingProject(true)}
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--fg-subtle)",
                  display: "flex",
                  alignItems: "center",
                  padding: 2,
                }}
                title="new project"
              >
                <PlusIcon />
              </button>
            </div>

            <nav style={{ padding: "0 6px", display: "flex", flexDirection: "column", gap: 1, flex: 1, overflowY: "auto" }}>
              {projects.length === 0 && (
                <span style={{ padding: "4px 8px", fontSize: 12, color: "var(--fg-subtle)" }}>no projects yet</span>
              )}
              {projects.map((p) => {
                const active = p.id === activeProject?.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setActiveProject(p);
                      router.push(`/board?project=${p.slug}`);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                      cursor: "pointer",
                      padding: active ? "5px 8px 5px 6px" : "5px 8px",
                      borderRadius: 5,
                      fontSize: 13,
                      lineHeight: 1.3,
                      color: active ? "var(--fg)" : "var(--fg-muted)",
                      background: active ? "var(--bg-selected)" : "transparent",
                      borderLeft: active ? "2px solid var(--brand-terracotta)" : "2px solid transparent",
                      fontWeight: active ? 500 : 400,
                      textAlign: "left",
                      border: "none",
                      width: "100%",
                    }}
                    onMouseEnter={(e) => {
                      if (!active) e.currentTarget.style.background = "var(--bg-hover)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = active ? "var(--bg-selected)" : "transparent";
                    }}
                  >
                    <ProjectIcon icon={p.icon} />
                    <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </nav>
          </>
        )}

        {/* footer */}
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
              width: 24,
              height: 24,
              borderRadius: 999,
              background: currentUser?.avatarColor ?? "#C2522D",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 600,
              flex: "none",
            }}
          >
            {currentUser ? initials(currentUser.name) : "?"}
          </span>
          {!collapsed && (
            <span style={{ fontSize: 12.5, color: "var(--fg)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {currentUser?.name ?? "account"}
            </span>
          )}
          <NotificationBell collapsed={collapsed} />
          <button
            onClick={() => router.push("/board/settings")}
            title="settings"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--fg-subtle)",
              display: "flex",
              alignItems: "center",
              padding: 2,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
          <button
            onClick={() => void handleLogout()}
            title="sign out"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "var(--fg-subtle)",
              display: "flex",
              alignItems: "center",
              padding: 2,
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </aside>

      {addingProject && activeWorkspace && (
        <NewProjectModal
          workspaceId={activeWorkspace.id}
          onCreated={(p) => {
            reloadProjects();
            setActiveProject(p);
            setAddingProject(false);
          }}
          onClose={() => setAddingProject(false)}
        />
      )}
    </>
  );
}
