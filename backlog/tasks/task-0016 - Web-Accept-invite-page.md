---
id: TASK-0016
title: 'Web: Accept invite page'
status: Done
assignee: []
created_date: '2026-05-22 12:34'
updated_date: '2026-05-22 14:57'
labels:
  - frontend
milestone: phase-2
dependencies:
  - TASK-0013
priority: high
ordinal: 16000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the invite acceptance flow at `/invite/[token]`.

Page behaviour:
- Calls `GET /invites/:token` to show workspace name, inviter name, and role
- If the user is not logged in: show the workspace preview with "Create account to join" and "Log in to join" buttons that redirect back to this page after auth (use `?next=/invite/:token`)
- If the user is logged in: show "Join [Workspace]" button that calls `POST /invites/:token/accept`, then redirects to `/board`
- If token is expired or used: show an error state with a link to request a new invite

The page must be accessible without auth (no middleware blocking).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Unauthenticated user sees workspace preview and login/register links
- [ ] #2 Authenticated user can accept and is redirected to /board
- [ ] #3 Expired/used token shows a clear error state
- [ ] #4 URL /invite/:token is excluded from the auth middleware redirect
<!-- AC:END -->
