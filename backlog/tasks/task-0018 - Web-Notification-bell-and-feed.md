---
id: TASK-0018
title: 'Web: Notification bell and feed'
status: Done
assignee: []
created_date: '2026-05-22 12:34'
updated_date: '2026-05-22 14:57'
labels:
  - frontend
milestone: phase-2
dependencies:
  - TASK-0015
priority: medium
ordinal: 18000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add a notification bell to the app shell with a live unread count and a dropdown feed.

Bell:
- Positioned in the Sidebar footer (near the user avatar / logout button)
- Shows an unread count badge (hidden when 0)
- Polls `GET /notifications/unread-count` every 30 seconds

Dropdown feed (opens on bell click):
- Lists the 20 most recent notifications: actor name, action description, issue title, relative timestamp
- Unread notifications have a distinct background
- Clicking a notification marks it read and navigates to `?issue=<issueId>`
- "Mark all as read" button at the top

Relative timestamps: use a lightweight helper (no library) — "just now", "2 min ago", "3 hours ago", "yesterday", date string beyond that.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Bell badge shows correct unread count
- [ ] #2 Count refreshes every 30 seconds without a page reload
- [ ] #3 Clicking a notification navigates to the issue modal and marks it read
- [ ] #4 Mark all as read clears the badge immediately (optimistic)
- [ ] #5 Relative timestamps are human-readable
<!-- AC:END -->
