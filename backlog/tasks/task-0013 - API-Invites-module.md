---
id: TASK-0013
title: 'API: Invites module'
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
ordinal: 13000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement workspace invite flow via shareable token links. No email — the owner copies the link and shares it manually.

Endpoints:
- `POST /workspaces/:id/invites` — OWNER only; creates a WorkspaceInvite with a UUID token and 7-day expiry; returns `{ token, url }`
- `GET /invites/:token` — public (no auth required); validates token (not expired, not used); returns `{ workspaceName, inviterName, role }`
- `POST /invites/:token/accept` — authenticated; marks invite as used, creates WorkspaceMember if not already a member; returns the workspace

Role enforcement: only OWNER can create invites. Use a guard that checks WorkspaceMember.role for the requesting user.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 OWNER can generate an invite link
- [ ] #2 Non-owner gets 403 on invite creation
- [ ] #3 GET /invites/:token returns workspace preview without auth
- [ ] #4 Expired or used tokens return 410 Gone
- [ ] #5 POST /invites/:token/accept adds the user as a MEMBER and is idempotent if already a member
<!-- AC:END -->
