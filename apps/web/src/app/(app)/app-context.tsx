"use client";

import { createContext, useContext } from "react";
import { SEED_ISSUES, type Issue } from "@/lib/data";
import type { Workspace, Project } from "@/lib/workspace-types";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
}

export interface AppContextValue {
  issues: Issue[];
  selectedIssueId: string | null;
  setSelectedIssueId: (id: string | null) => void;
  workspaces: Workspace[];
  activeWorkspace: Workspace | null;
  setActiveWorkspace: (w: Workspace) => void;
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project) => void;
  reloadWorkspaces: () => void;
  reloadProjects: () => void;
  currentUser: CurrentUser | null;
}

export const AppContext = createContext<AppContextValue>({
  issues: SEED_ISSUES,
  selectedIssueId: null,
  setSelectedIssueId: () => {},
  workspaces: [],
  activeWorkspace: null,
  setActiveWorkspace: () => {},
  projects: [],
  activeProject: null,
  setActiveProject: () => {},
  reloadWorkspaces: () => {},
  reloadProjects: () => {},
  currentUser: null,
});

export function useAppContext() {
  return useContext(AppContext);
}
