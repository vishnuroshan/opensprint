---
id: TASK-0006
title: 'Web: Auth UI (login & register)'
status: Done
assignee: []
created_date: '2026-05-14 18:45'
updated_date: '2026-05-14 18:53'
labels:
  - frontend
milestone: m-0
dependencies: []
modified_files:
  - apps/web/src/app/(auth)/login/page.tsx
  - apps/web/src/app/(auth)/register/page.tsx
priority: high
ordinal: 6000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the login and register pages in the Next.js app. The API's auth endpoints (POST /auth/register, POST /auth/login) already exist from Phase 0.

Pages:
- /login — email + password form, redirects to /board on success
- /register — name + email + password form, redirects to /board on success

Use TanStack Query mutations for the API calls. Store the JWT in an httpOnly cookie (set via API Set-Cookie header) or localStorage — match whatever the Phase 0 auth module returns. Redirect authenticated users away from /login and /register to /board.

Follow the design system tokens in apps/web/src/app/globals.css and the UI kit prototypes in .claude/design-system/ui_kits/ for visual reference.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Login form submits credentials, stores token, and redirects to /board
- [x] #2 Register form creates account and redirects to /board
- [x] #3 Validation errors from the API are displayed inline on the relevant field
- [x] #4 Authenticated users visiting /login or /register are redirected to /board
- [x] #5 Forms are accessible: labels associated with inputs, submit on Enter, focus management on error
- [x] #6 Loading state shown on submit button while request is in flight
<!-- AC:END -->
