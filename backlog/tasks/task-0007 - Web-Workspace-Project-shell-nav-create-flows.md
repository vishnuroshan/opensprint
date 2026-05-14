---
id: TASK-0007
title: 'Web: Workspace & Project shell (nav, create flows)'
status: Done
assignee: []
created_date: '2026-05-14 18:45'
updated_date: '2026-05-14 19:05'
labels:
  - frontend
milestone: m-0
dependencies:
  - TASK-0002
modified_files:
  - apps/web/src/app/(app)/layout.tsx
  - apps/web/src/app/(app)/app-context.tsx
  - apps/web/src/components/app/Sidebar.tsx
  - apps/web/src/components/app/TopBar.tsx
  - apps/web/src/app/onboarding/page.tsx
  - apps/web/src/app/api/workspaces/route.ts
  - 'apps/web/src/app/api/workspaces/[workspaceId]/projects/route.ts'
  - 'apps/web/src/app/api/workspaces/[workspaceId]/members/route.ts'
  - apps/web/src/app/api/auth/logout/route.ts
  - apps/web/src/middleware.ts
priority: high
ordinal: 7000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Build the application shell that wraps the board view: sidebar navigation, workspace switcher, and project create/select flows.

Layout (apps/web/src/app/(app)/layout.tsx or similar):
- Sidebar: workspace name + switcher dropdown, list of projects in current workspace, user avatar + logout
- Top bar: breadcrumb (workspace / project / board)
- Main area: slot for board view

Flows:
- /onboarding — shown when user has no workspace; form to create first workspace + first project
- Workspace switcher — dropdown lists user's workspaces; "New workspace" option opens modal
- Project list in sidebar — clicking navigates to /board/[projectSlug]; "New project" opens modal

Use Zustand for sidebar open/closed state. Use TanStack Query for workspace and project lists. All API calls go to the workspace and project endpoints from TASK-0002.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 New user is redirected to /onboarding; completing it creates workspace + project and lands on the board
- [x] #2 Sidebar lists all projects in the active workspace
- [x] #3 Workspace switcher lists all workspaces; switching updates the project list and navigates to the new workspace's first project
- [x] #4 New workspace and new project modals validate input and show API errors inline
- [x] #5 Sidebar collapsed/expanded state is persisted in Zustand
- [x] #6 Sidebar and top bar match the design system visual reference
<!-- AC:END -->
