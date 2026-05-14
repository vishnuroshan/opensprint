---
id: TASK-0004
title: 'API: Issue module (CRUD, move, reorder)'
status: Done
assignee: []
created_date: '2026-05-14 18:44'
updated_date: '2026-05-14 19:02'
labels:
  - backend
milestone: m-0
dependencies:
  - TASK-0003
modified_files:
  - apps/api/src/issue/issue.module.ts
  - apps/api/src/issue/issue.controller.ts
  - apps/api/src/issue/issue.service.ts
  - apps/api/src/issue/dto/create-issue.dto.ts
  - apps/api/src/issue/dto/update-issue.dto.ts
  - apps/api/src/issue/dto/move-issue.dto.ts
  - apps/api/src/issue/dto/list-issues.dto.ts
  - apps/api/src/app.module.ts
priority: high
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement the Issue NestJS module covering full CRUD plus Kanban-specific move and reorder operations. All routes authenticated.

**Endpoints** (apps/api/src/issue/):
- POST /projects/:projectId/issues — create issue (auto-increments Issue.number per project)
- GET /projects/:projectId/issues — list issues (optional filters: columnId, assigneeId, labelId)
- GET /issues/:id — get issue with labels, assignee, comment count
- PATCH /issues/:id — update title, description, priority, assigneeId, dueDate, status
- DELETE /issues/:id — delete issue
- PATCH /issues/:id/move — move issue to a column; body: { columnId, order }. Use fractional indexing (midpoint between neighbors) to set Issue.order so bulk reorder is rarely needed.

The move endpoint is the hot path for DnD drops — it must be fast (single DB write). Auto-increment issue number must be safe under concurrent inserts (use a transaction with SELECT MAX + 1).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Issue number auto-increments per project and is unique within project
- [x] #2 PATCH /issues/:id/move updates columnId and order in a single write
- [x] #3 Fractional indexing logic places moved issue correctly between its neighbors
- [x] #4 List endpoint filters correctly by columnId, assigneeId, and labelId
- [x] #5 GET issue response includes label list, assignee object, and commentCount
- [x] #6 Concurrent issue creation in the same project does not produce duplicate numbers (transaction-safe)
- [x] #7 All endpoints return 401 for unauthenticated, 404 for unknown IDs
<!-- AC:END -->
