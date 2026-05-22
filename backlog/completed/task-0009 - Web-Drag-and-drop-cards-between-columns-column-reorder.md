---
id: TASK-0009
title: 'Web: Drag and drop (cards between columns, column reorder)'
status: Done
assignee: []
created_date: '2026-05-14 18:45'
updated_date: '2026-05-22 06:19'
labels:
  - frontend
milestone: m-0
dependencies:
  - TASK-0004
  - TASK-0008
priority: high
ordinal: 9000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add drag-and-drop to the board view using dnd-kit. Builds on the static board from TASK-0008.

Two drag contexts:
1. **Card drag** — drag a card between columns or reorder within a column. On drop, call PATCH /issues/:id/move with the target columnId and computed order (midpoint between neighbors). Apply optimistic update to TanStack Query cache before the request resolves; roll back on error.
2. **Column drag** — drag a column to reorder. On drop, call POST /boards/:boardId/columns/reorder with the new column ID order. Apply optimistic update; roll back on error.

Use dnd-kit's SortableContext for both contexts. A single DndContext at the board level should handle both card and column drag — detect the active draggable type by its data attribute.

Keep drag overlay (ghost) styled to match the card/column dimensions. Show a drop indicator between cards when dragging over a column.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Cards can be dragged between columns; drop triggers PATCH /issues/:id/move
- [ ] #2 Cards can be reordered within a column; drop triggers PATCH /issues/:id/move with same columnId and new order
- [ ] #3 Columns can be reordered; drop triggers POST /boards/:boardId/columns/reorder
- [ ] #4 Optimistic update moves the card/column visually before API response
- [ ] #5 On API error, the board reverts to pre-drag state and shows a toast error
- [ ] #6 Drag overlay matches the dragged item's dimensions and is visually distinct (opacity/shadow)
- [ ] #7 Drop indicator line is shown between cards during a card drag
- [ ] #8 Drag works on touch devices (dnd-kit pointer sensor)
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented dnd-kit drag-and-drop on the Kanban board.\n\nNew files:\n- `SortableCard.tsx` — wraps IssueCard with useSortable, passes data.type=card\n- `SortableColumn.tsx` — wraps column UI with useSortable, data.type=column; contains SortableContext for cards\n- `api/issues/[issueId]/move/route.ts` — PATCH proxy\n- `api/boards/[boardId]/columns/reorder/route.ts` — POST proxy\n- `api/issues/[issueId]/route.ts` — GET/PATCH/DELETE proxy (pre-built for TASK-0010)\n\nModified:\n- `Board.tsx` — DndContext at root, SortableContext for columns (horizontal), onDragStart/Over/End handlers, DragOverlay ghost for both card and column types, optimistic state via localBoard with snapshot rollback on error\n- `IssueCard.tsx` — added `order: number` to IssueCardIssue interface\n- `board/page.tsx` — added `onIssueClick` prop (wired to no-op, TASK-0010 will connect)"
<!-- SECTION:FINAL_SUMMARY:END -->
