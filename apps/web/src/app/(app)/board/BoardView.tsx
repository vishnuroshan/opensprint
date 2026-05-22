"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TopBar from "@/components/app/TopBar";
import Board, { type BoardData } from "@/components/app/Board";
import IssueModal from "@/components/app/IssueModal";
import { useAppContext } from "../app-context";

export default function BoardView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { activeProject, activeWorkspace } = useAppContext();
  const [board, setBoard] = useState<BoardData | null>(null);
  const [loading, setLoading] = useState(false);

  const boardId = activeProject?.board?.id ?? null;
  const selectedIssueId = searchParams.get("issue");

  const fetchBoard = useCallback(async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/boards/${id}`);
      if (!res.ok) { setBoard(null); return; }
      setBoard((await res.json()) as BoardData);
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

  function openIssue(issueId: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("issue", issueId);
    router.push(`?${params.toString()}`, { scroll: false });
  }

  function closeIssue() {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("issue");
    router.push(`?${params.toString()}`, { scroll: false });
  }

  function refetch() {
    if (boardId) void fetchBoard(boardId);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <TopBar onNew={() => {}} />
      <Board
        board={board}
        loading={loading}
        activeProjectId={activeProject?.id ?? null}
        onRefetch={refetch}
        onIssueClick={openIssue}
      />
      {selectedIssueId && activeProject && activeWorkspace && (
        <IssueModal
          issueId={selectedIssueId}
          projectId={activeProject.id}
          workspaceId={activeWorkspace.id}
          onClose={closeIssue}
          onUpdated={refetch}
        />
      )}
    </div>
  );
}
