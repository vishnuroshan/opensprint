"use client";

import { createContext, useContext } from "react";
import { SEED_ISSUES, type Issue } from "@/lib/data";

export interface AppContextValue {
  issues: Issue[];
  selectedIssueId: string | null;
  setSelectedIssueId: (id: string | null) => void;
  openPalette: () => void;
}

export const AppContext = createContext<AppContextValue>({
  issues: SEED_ISSUES,
  selectedIssueId: null,
  setSelectedIssueId: () => {},
  openPalette: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}
