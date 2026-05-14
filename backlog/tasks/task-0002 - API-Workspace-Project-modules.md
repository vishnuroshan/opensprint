---
id: TASK-0002
title: 'API: Workspace & Project modules'
status: Done
assignee: []
created_date: '2026-05-14 18:44'
updated_date: '2026-05-14 18:58'
labels:
  - backend
milestone: m-0
dependencies:
  - TASK-0001
modified_files:
  - apps/api/src/workspace/workspace.module.ts
  - apps/api/src/workspace/workspace.controller.ts
  - apps/api/src/workspace/workspace.service.ts
  - apps/api/src/workspace/dto/create-workspace.dto.ts
  - apps/api/src/workspace/dto/update-workspace.dto.ts
  - apps/api/src/workspace/dto/add-member.dto.ts
  - apps/api/src/project/project.module.ts
  - apps/api/src/project/project.controller.ts
  - apps/api/src/project/project.service.ts
  - apps/api/src/project/dto/create-project.dto.ts
  - apps/api/src/project/dto/update-project.dto.ts
  - apps/api/src/app.module.ts
priority: high
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Implement NestJS modules for Workspace and Project resource management. All routes are authenticated (JWT guard). Follow the 1:1 module-to-domain pattern already established in apps/api/src/.

**Workspace module** (apps/api/src/workspace/):
- POST /workspaces — create workspace, auto-add creator as owner member
- GET /workspaces — list workspaces the current user is a member of
- GET /workspaces/:slug — get workspace by slug
- PATCH /workspaces/:id — update name (owner only)
- DELETE /workspaces/:id — delete (owner only)
- GET /workspaces/:id/members — list members with role
- POST /workspaces/:id/members — add member by email with role
- DELETE /workspaces/:id/members/:userId — remove member

**Project module** (apps/api/src/project/):
- POST /workspaces/:workspaceId/projects — create project (auto-creates one Board)
- GET /workspaces/:workspaceId/projects — list projects
- GET /workspaces/:workspaceId/projects/:slug — get project
- PATCH /workspaces/:workspaceId/projects/:id — update name/icon
- DELETE /workspaces/:workspaceId/projects/:id — delete

When a project is created, automatically create a Board record for it. Wire both modules into AppModule.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 All workspace CRUD endpoints return correct status codes and response shapes
- [x] #2 Creating a workspace automatically adds the creator as a member with role 'owner'
- [x] #3 List workspaces only returns workspaces the authenticated user belongs to
- [x] #4 Creating a project automatically creates an associated Board record
- [x] #5 All endpoints reject unauthenticated requests with 401
- [x] #6 Member management endpoints enforce owner-only access with 403 for non-owners
- [x] #7 Input validated with class-validator DTOs; invalid payloads return 400 with field errors
<!-- AC:END -->
