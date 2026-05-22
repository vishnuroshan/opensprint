---
id: TASK-0011
title: 'Web: Comments, Activity feed, and Attachments in card modal'
status: Done
assignee: []
created_date: '2026-05-14 18:46'
updated_date: '2026-05-22 06:44'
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

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Extended IssueModal with Comments, Activity feed, and Attachments.\n\nNew proxy routes:\n- GET/POST /api/issues/[issueId]/comments\n- PATCH/DELETE /api/comments/[commentId]\n- GET /api/issues/[issueId]/activity\n- GET/POST /api/issues/[issueId]/attachments\n- DELETE /api/attachments/[attachmentId]\n- GET /api/auth/me\n\nNew features in IssueModal:\n- Attachments section (always visible below description): file drop zone, XHR upload with progress bar, file list with download links and delete (uploader only)\n- Comments tab: threaded list with author avatar, relative timestamps, optimistic add, edit/delete for own comments\n- Activity tab: chronological event list with human-readable descriptions for all event types\n- Tabs switch between Comments and Activity\n\nAppContext changes:\n- Added CurrentUser interface and currentUser field\n- layout.tsx fetches /api/auth/me on mount and stores current user\n- IssueModal reads currentUser from context to gate edit/delete UI"
<!-- SECTION:FINAL_SUMMARY:END -->
