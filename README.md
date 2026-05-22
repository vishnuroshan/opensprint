# OpenSprint

Free, open-source, self-hostable project management platform. A focused Kanban board that runs on your server — no cloud accounts, no telemetry, no upsell. GPLv3.

---

## What it is

OpenSprint is a Jira alternative built for teams that want to own their data. One board per project, drag-and-drop columns and cards, inline editing, comments, file attachments, activity feed, and label management — all behind a single `docker compose up`.

---

## Running with Docker (recommended)

### Prerequisites

- Docker and Docker Compose

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/vishnuroshan/opensprint.git
cd opensprint

# 2. Create the environment file
cp .env.example .env.local
# Edit .env.local and set a strong JWT_SECRET

# 3. Start the full stack
docker compose up -d
```

The app will be available at `http://localhost:3000`.

Prisma migrations run automatically on API startup. No manual DB setup needed.

### Ports

| Service  | Host port |
|----------|-----------|
| Web (Next.js) | 3000 |
| API (NestJS)  | 3001 |
| PostgreSQL     | 5433 |

### Stopping

```bash
docker compose down        # stop containers, keep data
docker compose down -v     # stop containers and delete the database volume
```

### Rebuilding after code changes

```bash
docker compose build
docker compose up -d
```

---

## Running locally (development)

### Prerequisites

- Node.js 20+
- pnpm 9.14+
- PostgreSQL 16 (or use the Docker db service)

### Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Create the environment file
cp .env.example .env.local
# Set DATABASE_URL to point at your local Postgres instance

# 3. Apply database migrations
pnpm --filter @opensprint/db migrate

# 4. Start all apps in watch mode
pnpm dev
```

| App | URL |
|-----|-----|
| Web | http://localhost:3000 |
| API | http://localhost:3001 |
| Landing site | http://localhost:3002 |

---

## Environment variables

Create `.env.local` at the repo root:

```env
DATABASE_URL=postgresql://opensprint:opensprint@localhost:5433/opensprint
JWT_SECRET=<generate a strong random string>
PORT=3001
CORS_ORIGIN=http://localhost:3000
```

The Docker Compose file sets `DATABASE_URL` automatically for the `api` service. You only need to set `JWT_SECRET`.

---

## Scripts

All scripts run from the repo root via Turborepo.

| Command | What it does |
|---------|-------------|
| `pnpm dev` | Start all apps in development/watch mode |
| `pnpm build` | Build all apps for production |
| `pnpm lint` | Lint all packages |
| `pnpm test` | Run all tests |
| `pnpm clean` | Delete all build artifacts |

### Per-package scripts

```bash
# API
pnpm --filter @opensprint/api dev       # start API in watch mode
pnpm --filter @opensprint/api build     # compile TypeScript
pnpm --filter @opensprint/api test      # run tests

# Web (board app)
pnpm --filter @opensprint/web dev       # start Next.js dev server (port 3000)
pnpm --filter @opensprint/web build     # production build

# Landing site
pnpm --filter @opensprint/landing dev   # start landing dev server (port 3002)
pnpm --filter @opensprint/landing build # static export → apps/landing/out/

# Database
pnpm --filter @opensprint/db migrate    # run prisma migrate dev
pnpm --filter @opensprint/db generate  # regenerate Prisma client
pnpm --filter @opensprint/db studio    # open Prisma Studio
```

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Monorepo | Turborepo + pnpm workspaces |
| Board app | Next.js 15, React 19, TypeScript |
| Landing site | Next.js 15 (static export) |
| UI | Tailwind CSS v4, shadcn/ui |
| Animations | Framer Motion |
| Drag and drop | dnd-kit |
| Server state | TanStack Query |
| UI state | Zustand |
| Backend | NestJS 10 |
| Auth | JWT (httpOnly cookie), Passport |
| ORM | Prisma 6 |
| Database | PostgreSQL 16 |
| File uploads | Multer (stored on disk under `apps/api/uploads/`) |
| Deployment | Docker Compose |

---

## Monorepo structure

```
apps/
  web/        # Next.js board app — served at /board, /onboarding, /login, /register
  api/        # NestJS REST API (port 3001)
  landing/    # Static marketing site (opensprint.io) — separate from the board app
packages/
  db/         # Prisma schema and migrations
  ui/         # Shared component stubs (shadcn/ui)
```

---

## API modules

| Module | Prefix | Responsibility |
|--------|--------|---------------|
| Auth | `/auth` | Register, login, logout, current user |
| Workspace | `/workspaces` | Workspace CRUD, member management |
| Project | `/projects` | Project CRUD within a workspace |
| Board | `/boards` | Board fetch, column reorder |
| Column | `/columns` | Column CRUD |
| Issue | `/issues` | Issue CRUD, move between columns, ordering |
| Label | `/labels` | Label CRUD, issue label assignment |
| Comment | `/comments` | Comment CRUD on issues |
| Attachment | `/attachments` | File upload and delete on issues |
| Activity | — | Read-only activity feed per issue |

---

## License

[GPLv3](LICENSE) — free to use, modify, and self-host. Modifications must be open-sourced under the same license.
