---
id: TASK-0011
title: 'Web: Comments, Activity feed, and Attachments in card modal'
status: To Do
assignee: []
created_date: '2026-05-14 18:46'
labels:
  - frontend
milestone: m-0
dependencies:
  - TASK-0005
  - TASK-0010
priority: medium
ordinal: 11000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Extend the card detail modal (TASK-0010) with Comments, Activity, and Attachments sections.

**Comments tab:**
- List of comments (author avatar, name, timestamp, body); newest at bottom
- Textarea at bottom to write a new comment; POST /issues/:issueId/comments on submit
- Edit (pencil icon on hover, author only) and delete (author only) per comment
- Optimistic add: append comment to list before API resolves; remove on error

**Activity tab:**
- Chronological list of activity events from GET /issues/:issueId/activity
- Each event shows actor avatar, human-readable description (e.g. "Alice changed priority to P1"), and relative timestamp
- Render different event types with appropriate wording (issue_created, issue_updated, comment_added, label_added, label_removed, assignee_changed, due_date_changed)

**Attachments section** (below description, always visible):
- File drop zone + "Attach file" button; POST /issues/:issueId/attachments (multipart)
- List of attached files: filename, size, upload date, download link, delete button (uploader only)
- Show upload progress bar during upload
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Comments load and display with author info and timestamps
- [ ] #2 New comment appears optimistically and persists after API confirms
- [ ] #3 Edit and delete are restricted to the comment author; UI hides the actions for others
- [ ] #4 Activity tab shows all event types with human-readable descriptions
- [ ] #5 Relative timestamps update without a page reload (e.g. '2 minutes ago')
- [ ] #6 Attachment drop zone accepts files; upload progress is shown
- [ ] #7 Attached files list shows download links and delete button (uploader only)
- [ ] #8 Deleting an attachment removes it from the list immediately
<!-- AC:END -->
