"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import IssueCard, { type IssueCardIssue } from "./IssueCard";

interface SortableCardProps {
  issue: IssueCardIssue;
  columnId: string;
  onClick: () => void;
}

export default function SortableCard({ issue, columnId, onClick }: SortableCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: issue.id,
    data: { type: "card", columnId, issue },
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
      {...attributes}
      {...listeners}
    >
      <IssueCard issue={issue} onClick={onClick} />
    </div>
  );
}
