"use client";

import { createContext, useContext } from "react";
import { SEED_ISSUES, type Issue } from "@/lib/data";
import type { Workspace, Project } from "@/lib/workspace-types";

export interface AppContextValue {
  issues: Issue[];
  selectedIssueId: string | null;
  setSelectedIssueId: (id: string | null) => void;
  openPalette: () => void;
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  setActiveWorkspace: (w: Workspace) => void;
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project) => void;
  reloadWorkspaces: () => void;
  reloadProjects: () => void;
}

export const AppContext = createContext<AppContextValue>({
  issues: SEED_ISSUES,
  selectedIssueId: null,
  setSelectedIssueId: () => {},
  openPalette: () => {},
  workspaces: [],
  activeWorkspace: null,
  setActiveWorkspace: () => {},
  projects: [],
  activeProject: null,
  setActiveProject: () => {},
  reloadWorkspaces: () => {},
  reloadProjects: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}
