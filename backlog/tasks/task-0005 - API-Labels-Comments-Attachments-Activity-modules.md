---
id: TASK-0005
title: 'API: Labels, Comments, Attachments, Activity modules'
status: Done
assignee: []
created_date: '2026-05-14 18:45'
updated_date: '2026-05-14 19:09'
labels:
  - backend
milestone: m-0
dependencies:
  - TASK-0004
modified_files:
  - apps/api/src/activity/activity.module.ts
  - apps/api/src/activity/activity.controller.ts
  - apps/api/src/activity/activity.service.ts
  - apps/api/src/label/label.module.ts
  - apps/api/src/label/label.controller.ts
  - apps/api/src/label/label.service.ts
  - apps/api/src/label/dto/create-label.dto.ts
  - apps/api/src/label/dto/update-label.dto.ts
  - apps/api/src/comment/comment.module.ts
  - apps/api/src/comment/comment.controller.ts
  - apps/api/src/comment/comment.service.ts
  - apps/api/src/comment/dto/create-comment.dto.ts
  - apps/api/src/comment/dto/update-comment.dto.ts
  - apps/api/src/attachment/attachment.module.ts
  - apps/api/src/attachment/attachment.controller.ts
  - apps/api/src/attachment/attachment.service.ts
  - apps/api/src/app.module.ts
  - apps/api/src/main.ts
priority: medium
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement four supporting NestJS modules. All routes authenticated.

**Labels** (apps/api/src/label/):
- POST /projects/:projectId/labels — create label (name + color)
- GET /projects/:projectId/labels — list project labels
- PATCH /labels/:id — update name/color
- DELETE /labels/:id — delete label (removes all IssueLabel join rows)
- POST /issues/:issueId/labels/:labelId — assign label to issue
- DELETE /issues/:issueId/labels/:labelId — remove label from issue

**Comments** (apps/api/src/comment/):
- POST /issues/:issueId/comments — create comment, emit Activity event
- GET /issues/:issueId/comments — list comments (newest last)
- PATCH /comments/:id — edit comment body (author only)
- DELETE /comments/:id — delete comment (author only)

**Attachments** (apps/api/src/attachment/):
- POST /issues/:issueId/attachments — multipart upload; store file on local disk under /uploads; record Attachment row
- GET /issues/:issueId/attachments — list attachments
- DELETE /attachments/:id — delete file from disk + DB row (uploader or project member)
- GET /uploads/:filename — serve static files (configure NestJS ServeStaticModule)

**Activity** (apps/api/src/activity/):
- GET /issues/:issueId/activity — list activity events for an issue (oldest first)
- Internal ActivityService.emit(type, payload, issueId, actorId) — called by Issue, Comment, Label modules on mutations; not a public endpoint

Activity types to emit: issue_created, issue_updated (with changed fields in payload), comment_added, label_added, label_removed, assignee_changed, due_date_changed.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Label CRUD endpoints work; deleting a label removes its IssueLabel join rows
- [x] #2 Assigning/removing a label from an issue updates the join table and emits label_added/label_removed activity
- [x] #3 Comment create/edit/delete enforce author-only for edit and delete
- [x] #4 Comment creation emits comment_added activity event
- [x] #5 Attachment upload stores file to disk and records the row; filename is sanitized before writing
- [x] #6 Uploaded files are served via GET /uploads/:filename
- [x] #7 GET /issues/:id/activity returns events ordered oldest-first with actor info
- [x] #8 Activity is emitted for all tracked mutation types
<!-- AC:END -->
