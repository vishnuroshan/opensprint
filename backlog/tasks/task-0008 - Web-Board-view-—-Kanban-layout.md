---
id: TASK-0008
title: 'Web: Board view — Kanban layout'
status: In Progress
assignee: []
created_date: '2026-05-14 18:45'
updated_date: '2026-05-14 19:05'
labels:
  - frontend
milestone: m-0
dependencies:
  - TASK-0003
  - TASK-0007
priority: high
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the Kanban board view at /board/[projectSlug]. This task covers static rendering only — DnD is handled in a separate task (TASK-0009).

Board layout:
- Horizontal scrolling column list; each column shows its name, issue count, and a vertically scrolling card list
- Each card shows: issue number, title, priority badge, assignee avatar, due date chip (red if overdue), label chips
- "Add column" button at the end of the column list
- "Add card" button at the bottom of each column (inline quick-create input)
- Column header has a "..." menu: rename, delete

Data fetching:
- Use TanStack Query to fetch GET /boards/:id (returns columns + issues)
- Board ID is resolved from the project slug via the project API
- Invalidate and refetch board query after any mutation (column create/delete, issue create)

This is a Client Component subtree. The board page itself can be a Server Component that passes the boardId down.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Board renders all columns in order with their issues
- [ ] #2 Each card displays number, title, priority, assignee avatar, due date, and labels
- [ ] #3 Due date chip is styled differently when the date is past today
- [ ] #4 Add column form appends a new column via POST and refetches the board
- [ ] #5 Inline quick-create in a column creates an issue via POST and it appears in that column
- [ ] #6 Column rename and delete work via their API endpoints; board refetches after each
- [ ] #7 Board horizontally scrolls when columns overflow the viewport
- [ ] #8 Empty column shows a placeholder that still accepts the quick-create action
<!-- AC:END -->
