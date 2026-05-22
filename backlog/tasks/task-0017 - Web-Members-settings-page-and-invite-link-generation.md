---
id: TASK-0017
title: 'Web: Members settings page and invite link generation'
status: Done
assignee: []
created_date: '2026-05-22 12:34'
updated_date: '2026-05-22 14:57'
labels:
  - frontend
milestone: phase-2
dependencies:
  - TASK-0013
  - TASK-0014
priority: high
ordinal: 17000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the workspace members management page at `/board/settings/members`.

Layout:
- Member list: avatar, name, email, role badge (OWNER / MEMBER), joined date
- OWNER sees a "Remove" button next to each MEMBER row (cannot remove themselves)
- OWNER sees a "Generate invite link" button that calls `POST /workspaces/:id/invites` and copies the resulting URL to clipboard with a toast confirmation
- Role is displayed but not editable in Phase 2

Add a "Settings" link in the Sidebar pointing to this page. Add the route to the middleware matcher so it is protected.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Member list shows all workspace members with role badges
- [ ] #2 OWNER can remove a MEMBER (confirmed via a simple inline confirmation)
- [ ] #3 Invite link is copied to clipboard with feedback
- [ ] #4 MEMBER does not see the remove or invite buttons
- [ ] #5 Route is protected by middleware
<!-- AC:END -->
