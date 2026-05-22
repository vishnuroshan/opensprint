---
id: TASK-0010
title: 'Web: Card detail modal (fields, labels, assignee, due date)'
status: Done
assignee: []
created_date: '2026-05-14 18:46'
updated_date: '2026-05-22 06:22'
labels:
  - frontend
milestone: m-0
dependencies:
  - TASK-0005
  - TASK-0008
priority: high
ordinal: 10000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the card detail modal that opens when a user clicks a card on the board. This is the primary issue editing surface.

Modal layout (slide-over or centered dialog):
- Left/main area: editable title (click-to-edit), rich text description (textarea for now), tabs for Comments and Activity
- Right sidebar: metadata fields — Status, Priority, Assignee, Labels, Due Date, Created date

Interactions:
- Title and description: click to edit, blur or Cmd+Enter to save via PATCH /issues/:id
- Assignee: dropdown of workspace members; selecting calls PATCH /issues/:id
- Priority: segmented control (P1/P2/P3); selection calls PATCH /issues/:id
- Due date: date picker input; calls PATCH /issues/:id
- Labels: multi-select dropdown of project labels; add/remove calls POST|DELETE /issues/:issueId/labels/:labelId
- "Manage labels" link opens a small label management panel (create/edit/delete project labels)

All field saves are optimistic — update local TanStack Query cache immediately, revert on error. Modal URL should be reflected in the query string (?issue=ISSUE-ID) so it can be linked and restored on page reload.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Clicking a card opens the modal and loads issue data via GET /issues/:id
- [ ] #2 Title and description are inline-editable and save on blur/Cmd+Enter
- [ ] #3 Assignee, priority, due date, and labels each save immediately on selection
- [ ] #4 All field mutations are optimistic with rollback on API error
- [ ] #5 Label management panel allows creating, renaming, and deleting project labels
- [ ] #6 Modal URL is reflected in query string and restores on page reload
- [ ] #7 Closing the modal navigates back without losing board scroll position
- [ ] #8 Modal is keyboard navigable and closable with Escape
<!-- AC:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented the card detail modal (IssueModal.tsx) and wired it into the board page.\n\nNew files:\n- `IssueModal.tsx` — full-screen overlay modal with left content area + right metadata sidebar. Inline-editable title and description, priority segmented control, assignee dropdown (workspace members), due date picker, label multi-select, label manager panel (create/delete labels). All mutations are optimistic with rollback.\n- `api/issues/[issueId]/labels/[labelId]/route.ts` — POST/DELETE proxy\n- `api/projects/[projectId]/labels/route.ts` — GET/POST proxy\n- `api/labels/[labelId]/route.ts` — PATCH/DELETE proxy\n\nModified:\n- `board/page.tsx` — added `useSearchParams` for `?issue=<id>` URL sync, `openIssue`/`closeIssue` push/pop via router, renders IssueModal when query param present\n- `Board.tsx` — `onIssueClick` now calls `openIssue` (was no-op)"
<!-- SECTION:FINAL_SUMMARY:END -->
