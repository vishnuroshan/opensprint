---
id: TASK-0001
title: 'DB: Phase 1 schema additions'
status: Done
assignee: []
created_date: '2026-05-14 18:44'
updated_date: '2026-05-14 18:53'
labels:
  - backend
  - database
milestone: m-0
dependencies: []
modified_files:
  - packages/db/prisma/schema.prisma
  - packages/db/prisma/migrations/20260514185304_phase1_additions/migration.sql
priority: high
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add all new models and fields required by Phase 1 to the Prisma schema and generate a migration.

Current schema (packages/db/prisma/schema.prisma) has: User, Workspace, WorkspaceMember, Project, Issue (with IssueLabel per-issue), Comment, Activity.

Required additions:
- `Board` model: belongs to Project (one board per project for now), has id, projectId, name, createdAt, updatedAt
- `Column` model: belongs to Board, has id, boardId, name, order (Int), createdAt, updatedAt
- `Issue.columnId` (nullable FK → Column) and `Issue.order` (Float, for fractional indexing within a column)
- `Issue.dueDate` (DateTime, nullable)
- Drop `IssueLabel` table and replace with:
  - `Label` model: project-level, has id, projectId, name, color, createdAt
  - `IssueLabel` join table: issueId + labelId (rename/replace old table)
- `Attachment` model: id, issueId, filename, url, size (Int bytes), mimeType, uploadedById, createdAt

Run `pnpm prisma migrate dev --name phase1_additions` from packages/db after schema changes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Board model exists with FK to Project; cascade delete removes board when project is deleted
- [x] #2 Column model exists with FK to Board and an integer order field; cascade delete removes columns when board is deleted
- [x] #3 Issue has nullable columnId (FK → Column) and Float order field, plus nullable dueDate
- [x] #4 IssueLabel per-issue table is replaced by a project-level Label model and an IssueLabel join table (issueId + labelId)
- [x] #5 Attachment model exists with FK to Issue and uploadedById FK to User
- [x] #6 Migration file is generated and applies cleanly against a fresh database
- [x] #7 Prisma client is regenerated and all types compile without errors
<!-- AC:END -->
