"use client";

import { useEffect, useState, useCallback } from "react";
import TopBar from "@/components/app/TopBar";
import Board, { type BoardData } from "@/components/app/Board";
import { useAppContext } from "../app-context";

export default function BoardPage() {
  const { activeProject, openPalette } = useAppContext();
  const [board, setBoard] = useState<BoardData | null>(null);
  const [loading, setLoading] = useState(false);

  const boardId = activeProject?.board?.id ?? null;

  const fetchBoard = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/boards/${id}`);
      if (!res.ok) {
        setBoard(null);
        return;
      }
      const data = (await res.json()) as BoardData;
      setBoard(data);
    } catch {
      setBoard(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (boardId) {
      void fetchBoard(boardId);
    } else {
      setBoard(null);
    }
  }, [boardId, fetchBoard]);

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <TopBar onPaletteOpen={openPalette} onNew={() => {}} />
      <Board
        board={board}
        loading={loading}
        activeProjectId={activeProject?.id ?? null}
        onRefetch={() => { if (boardId) void fetchBoard(boardId); }}
      />
    </div>
  );
}
