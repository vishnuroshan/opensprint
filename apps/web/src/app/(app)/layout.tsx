"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/app/Sidebar";
import StatusBar from "@/components/app/StatusBar";
import Inspector from "@/components/app/Inspector";
import CommandPalette from "@/components/app/CommandPalette";
import { SEED_ISSUES, type Issue, type StatusKey } from "@/lib/data";
import { AppContext } from "./app-context";
import { useTheme } from "@/components/ThemeProvider";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeProject, setActiveProject] = useState("core");
  const [issues, setIssues] = useState<Issue[]>(SEED_ISSUES);
  const { toggleTheme } = useTheme();

  const selectedIssue = issues.find((i) => i.id === selectedIssueId) ?? null;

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

  return (
    <AppContext.Provider
      value={{
        issues,
        selectedIssueId,
        setSelectedIssueId,
        openPalette: () => setPaletteOpen(true),
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <Sidebar activeProject={activeProject} onSelectProject={setActiveProject} />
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
