"use client";

import TopBar from "@/components/app/TopBar";
import Board from "@/components/app/Board";
import { useAppContext } from "../app-context";

export default function BoardPage() {
  const { issues, selectedIssueId, setSelectedIssueId, openPalette } = useAppContext();

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <TopBar
        onPaletteOpen={openPalette}
        onNew={() => {}}
      />
      <Board
        issues={issues}
        selectedId={selectedIssueId}
        onSelect={setSelectedIssueId}
        onNew={() => {}}
      />
    </div>
  );
}
