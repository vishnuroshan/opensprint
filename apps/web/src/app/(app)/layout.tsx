"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/app/Sidebar";
import StatusBar from "@/components/app/StatusBar";
import Inspector from "@/components/app/Inspector";
import CommandPalette from "@/components/app/CommandPalette";
import { SEED_ISSUES, type Issue, type StatusKey } from "@/lib/data";
import { AppContext } from "./app-context";
import { useTheme } from "@/components/ThemeProvider";
import type { Workspace, Project } from "@/lib/workspace-types";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [issues, setIssues] = useState<Issue[]>(SEED_ISSUES);
  const { toggleTheme } = useTheme();

  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [activeWorkspace, setActiveWorkspace] = useState<Workspace | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const selectedIssue = issues.find((i) => i.id === selectedIssueId) ?? null;

  const fetchWorkspaces = useCallback(async () => {
    try {
      const res = await fetch("/api/workspaces");
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = (await res.json()) as Workspace[];
      setWorkspaces(data);
      if (data.length === 0) {
        router.push("/onboarding");
        return;
      }
      setActiveWorkspace((prev) => prev ?? data[0]);
    } catch {
      // network error — leave state as-is
    }
  }, [router]);

  const fetchProjects = useCallback(async (workspaceId: string) => {
    try {
      const res = await fetch(`/api/workspaces/${workspaceId}/projects`);
      if (!res.ok) return;
      const data = (await res.json()) as Project[];
      setProjects(data);
      setActiveProject((prev) => prev ?? data[0] ?? null);
    } catch {
      // network error — leave state as-is
    }
  }, []);

  useEffect(() => {
    void fetchWorkspaces();
  }, [fetchWorkspaces]);

  useEffect(() => {
    if (activeWorkspace) {
      void fetchProjects(activeWorkspace.id);
    }
  }, [activeWorkspace, fetchProjects]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === "L") {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTheme]);

  const handleStatusChange = (status: StatusKey) => {
    if (!selectedIssueId) return;
    setIssues((prev) =>
      prev.map((i) => (i.id === selectedIssueId ? { ...i, status } : i))
    );
  };

  const handleSetActiveWorkspace = (w: Workspace) => {
    setActiveWorkspace(w);
    setProjects([]);
    setActiveProject(null);
  };

  return (
    <AppContext.Provider
      value={{
        issues,
        selectedIssueId,
        setSelectedIssueId,
        openPalette: () => setPaletteOpen(true),
        workspaces,
        activeWorkspace,
        setActiveWorkspace: handleSetActiveWorkspace,
        projects,
        activeProject,
        setActiveProject,
        reloadWorkspaces: () => { void fetchWorkspaces(); },
        reloadProjects: () => { if (activeWorkspace) void fetchProjects(activeWorkspace.id); },
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <Sidebar />
          <div style={{ display: "flex", flex: 1, flexDirection: "column", minWidth: 0 }}>
            {children}
          </div>
          {selectedIssue && (
            <Inspector
              issue={selectedIssue}
              onClose={() => setSelectedIssueId(null)}
              onStatusChange={handleStatusChange}
            />
          )}
        </div>
        <StatusBar />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onJump={(id) => {
            setSelectedIssueId(id);
            setPaletteOpen(false);
          }}
        />
      </div>
    </AppContext.Provider>
  );
}
