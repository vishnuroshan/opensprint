---
id: TASK-0019
title: 'Web: @mention autocomplete in comment input'
status: To Do
assignee: []
created_date: '2026-05-22 12:34'
labels:
  - frontend
milestone: phase-2
dependencies:
  - TASK-0015
  - TASK-0011
priority: medium
ordinal: 19000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add `@mention` autocomplete to the comment textarea in the issue modal.

Behaviour:
- Typing `@` followed by one or more characters opens a dropdown of matching workspace members (filter by name prefix, case-insensitive)
- Arrow keys navigate, Enter or click selects, Escape dismisses
- Selecting a member inserts `@name` into the textarea at the cursor position
- The dropdown is positioned below the `@` character in the text
- If no members match the typed prefix, the dropdown closes

The member list comes from the workspace members already fetched by the issue modal. No additional API call needed.

Keep the implementation simple — plain textarea with manual cursor tracking, not a rich text editor.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Typing @ opens a member list filtered by the typed prefix
- [ ] #2 Arrow keys and Enter navigate and select
- [ ] #3 Escape closes the dropdown
- [ ] #4 Selected member name is inserted at the cursor
- [ ] #5 Dropdown closes when no members match
<!-- AC:END -->
