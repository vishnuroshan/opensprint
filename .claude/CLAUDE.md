# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Free, open-source, self-hostable project management platform (Jira alternative). GPLv3. Success metric: `docker compose up -d` → running in under 5 minutes.

**Non-goals:** billing, cloud hosting, enterprise features, mobile app.

## Stack

| Layer | Choice |
|---|---|
| Monorepo | Turborepo |
| Frontend | Next.js · React · TypeScript |
| UI | Tailwind · shadcn/ui · Framer Motion |
| State | TanStack Query (server state) · Zustand (UI state) |
| DnD | dnd-kit |
| Backend | NestJS |
| DB | PostgreSQL + Prisma |
| Deploy | Docker Compose |

## Monorepo Structure

```
apps/
  web/        # Next.js frontend (marketing site at / + app at /board)
  api/        # NestJS backend (port 3001)
packages/
  db/         # Prisma schema + migrations
  ui/         # Shared shadcn/ui components (stub)
```

## Commands

```bash
pnpm install              # Install all dependencies
pnpm dev                  # Run all apps in dev mode
pnpm build                # Build all apps
pnpm lint                 # Lint all packages
pnpm test                 # Run all tests
pnpm --filter=api test    # Run tests for a single package

# DB (from packages/db)
pnpm prisma migrate dev   # Apply migrations in dev
pnpm prisma studio        # Open Prisma Studio

# Docker
docker compose up -d      # Start full stack (postgres + api + web)
docker compose down       # Stop
```

## Design System

The full design system bundle lives at `.claude/design-system/`. Read `project/README.md` for visual rules (palette, type, motion, components) and `project/colors_and_type.css` for all CSS tokens. The `ui_kits/web/` and `ui_kits/app/` directories contain the JSX prototypes that the production components are based on — use them as the visual reference for any UI work.

The design tokens are applied via CSS variables in `apps/web/src/app/globals.css` and mapped to Tailwind in `apps/web/tailwind.config.ts`.

## Architecture Notes

- **Server Components by default** in Next.js; only drop to Client Components when interactivity or browser APIs are needed.
- **Optimistic UI** for all Kanban mutations (card move, column reorder, field updates) — update local state before the API call resolves.
- **TanStack Query** owns all server state; Zustand is for ephemeral UI state only (modals, drag state, sidebar open/closed).
- **NestJS modules** map 1:1 to domain features (boards, cards, columns, comments, users, auth, etc.). No cross-module direct imports — go through the module's public service.
- **Prisma** is the only layer that touches the DB. No raw SQL unless Prisma cannot express it, and only in a dedicated repository method.
- **Auth** handled in Phase 0 — all subsequent features assume an authenticated user context is available via request.

## Engineering Rules

- KISS, YAGNI, SRP, guard clauses, composition over inheritance.
- Small files and functions; clear naming over comments.
- Typed everywhere — no `any`, no implicit returns in async functions.
- Early returns to avoid nesting.

## Milestones

| Phase | Goal |
|---|---|
| 0 — Foundation | Monorepo, API, DB, auth, CI, design system, dark mode |
| 1 — Kanban MVP | Workspace/project/board, columns, cards, DnD, labels, assignee, due dates, comments, attachments, activity |
| 2 — Collaboration | Invites, roles/permissions, mentions, notifications |
| 3 — Agile | Backlog, sprint planning, story points, burndown |
| 4 — Self-Hosting | Backups, restore, logs, health checks, install docs |
| 5 — Import/Export | Jira/Trello import, JSON export |
| 6 — Plugin System | Hooks for roadmap, docs, time tracking, OKRs |

**Phase 0 done when:** project runs locally in one command.
**Phase 1 done when:** a team can run a sprint with it.

<!-- BACKLOG.MD MCP GUIDELINES START -->

<CRITICAL_INSTRUCTION>

## BACKLOG WORKFLOW INSTRUCTIONS

This project uses Backlog.md MCP for all task and project management activities.

**CRITICAL GUIDANCE**

- If your client supports MCP resources, read `backlog://workflow/overview` to understand when and how to use Backlog for this project.
- If your client only supports tools or the above request fails, call `backlog.get_backlog_instructions()` to load the tool-oriented overview. Use the `instruction` selector when you need `task-creation`, `task-execution`, or `task-finalization`.

- **First time working here?** Read the overview resource IMMEDIATELY to learn the workflow
- **Already familiar?** You should have the overview cached ("## Backlog.md Overview (MCP)")
- **When to read it**: BEFORE creating tasks, or when you're unsure whether to track work

These guides cover:
- Decision framework for when to create tasks
- Search-first workflow to avoid duplicates
- Links to detailed guides for task creation, execution, and finalization
- MCP tools reference

You MUST read the overview resource to understand the complete workflow. The information is NOT summarized here.

</CRITICAL_INSTRUCTION>

<!-- BACKLOG.MD MCP GUIDELINES END -->
