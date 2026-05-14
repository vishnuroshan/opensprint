---
id: TASK-0003
title: 'API: Board & Column modules'
status: Done
assignee: []
created_date: '2026-05-14 18:44'
updated_date: '2026-05-14 19:00'
labels:
  - backend
milestone: m-0
dependencies:
  - TASK-0002
modified_files:
  - apps/api/src/board/board.module.ts
  - apps/api/src/board/board.controller.ts
  - apps/api/src/board/board.service.ts
  - apps/api/src/column/column.module.ts
  - apps/api/src/column/column.controller.ts
  - apps/api/src/column/column.service.ts
  - apps/api/src/column/dto/create-column.dto.ts
  - apps/api/src/column/dto/update-column.dto.ts
  - apps/api/src/column/dto/reorder-columns.dto.ts
  - apps/api/src/app.module.ts
priority: high
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement NestJS modules for Board and Column management. All routes authenticated.

**Board module** (apps/api/src/board/):
- GET /boards/:id — get board with columns (ordered by Column.order) and issues per column

**Column module** (apps/api/src/column/):
- POST /boards/:boardId/columns — create column (appended to end, order = max+1)
- PATCH /columns/:id — update column name
- DELETE /columns/:id — delete column (issues in column get columnId set to null)
- POST /boards/:boardId/columns/reorder — accepts ordered array of column IDs, updates Column.order values

Column reorder must be a single atomic transaction. Wire both modules into AppModule.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 GET /boards/:id returns board with columns sorted by order, each column containing its issues sorted by Issue.order
- [x] #2 POST column appends at end with correct order value
- [x] #3 DELETE column sets columnId=null on all issues in that column rather than deleting the issues
- [x] #4 POST reorder updates all column order values in a single DB transaction
- [x] #5 All endpoints return 401 for unauthenticated requests
- [x] #6 Invalid boardId or columnId returns 404
<!-- AC:END -->
