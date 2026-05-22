---
id: TASK-0012
title: 'DB: Phase 2 schema additions'
status: Done
assignee: []
created_date: '2026-05-22 12:33'
updated_date: '2026-05-22 14:57'
labels:
  - backend
  - db
milestone: phase-2
dependencies: []
priority: high
ordinal: 12000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add the schema changes required for Phase 2 collaboration features.

Changes:
- Convert `WorkspaceMember.role` from `String` to an enum `WorkspaceRole` with values `OWNER` and `MEMBER`
- Add `WorkspaceInvite` model: id, workspaceId, createdByUserId, token (unique UUID), role (WorkspaceRole default MEMBER), expiresAt, usedAt (nullable), createdAt
- Add `Notification` model: id, userId, type (String), payload (Json), read (Boolean default false), createdAt

Run `pnpm --filter @opensprint/db migrate` after schema changes.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Migration applies cleanly with no data loss on existing WorkspaceMember rows
- [ ] #2 WorkspaceRole enum is generated in Prisma client
- [ ] #3 WorkspaceInvite and Notification models are queryable
<!-- AC:END -->
