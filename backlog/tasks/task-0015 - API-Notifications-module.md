---
id: TASK-0015
title: 'API: Notifications module'
status: Done
assignee: []
created_date: '2026-05-22 12:34'
updated_date: '2026-05-22 14:57'
labels:
  - backend
milestone: phase-2
dependencies:
  - TASK-0012
priority: medium
ordinal: 15000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement in-app notification delivery and retrieval.

Notification triggers (created server-side, not by the client):
- Issue assigned to a user → notify the assignee
- `@username` mentioned in a comment → notify the mentioned user
- Comment added to an issue the user is assigned to → notify the assignee (if commenter != assignee)

Endpoints:
- `GET /notifications` — returns current user's notifications, newest first, limit 50
- `PATCH /notifications/:id/read` — marks one notification as read
- `PATCH /notifications/read-all` — marks all unread notifications as read
- `GET /notifications/unread-count` — returns `{ count: number }` for the bell badge

Notification payload shape: `{ issueId, issueTitle, actorName, workspaceId, projectId }`

Mention detection: in CommentService.create and CommentService.update, parse `@name` patterns against workspace members and create Notification rows for matched users.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Assigning an issue creates a notification for the assignee
- [ ] #2 Posting a comment with @name creates a notification for the mentioned user if they are a workspace member
- [ ] #3 GET /notifications returns paginated results
- [ ] #4 PATCH /notifications/read-all marks all unread as read
- [ ] #5 GET /notifications/unread-count returns correct count
<!-- AC:END -->
