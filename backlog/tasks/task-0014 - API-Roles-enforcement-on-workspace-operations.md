---
id: TASK-0014
title: 'API: Roles enforcement on workspace operations'
status: Done
assignee: []
created_date: '2026-05-22 12:34'
updated_date: '2026-05-22 14:57'
labels:
  - backend
milestone: phase-2
dependencies:
  - TASK-0012
priority: high
ordinal: 14000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Enforce OWNER/MEMBER role checks on workspace-scoped operations. Add a reusable `WorkspaceRoleGuard` that reads the requesting user's role from WorkspaceMember and throws 403 if the required role is not met.

OWNER-only operations:
- Delete workspace
- Remove a member from workspace
- Change a member's role
- Create invite (covered in TASK-0013)

MEMBER operations (default — any workspace member):
- Create/rename/delete project
- Create/rename/delete board columns
- Create/edit/delete issues
- Upload/delete attachments

The guard should be applied as a decorator at the controller method level, not as a blanket interceptor, so it stays surgical.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 WorkspaceRoleGuard is reusable via a decorator
- [ ] #2 MEMBER attempting an OWNER-only action gets 403
- [ ] #3 OWNER can perform all operations
- [ ] #4 Existing passing tests still pass
<!-- AC:END -->
