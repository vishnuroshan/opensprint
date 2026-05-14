# RULES.md

## Philosophy
Readable > clever. Flat > nested. Explicit > implicit. Delete > comment out.

---

## Code Patterns
- **Early return:** guard clauses first, happy path last — no `else` after a `return`
- **Max nesting:** 2 levels hard cap — assert and exit, don't wrap
- **SRP:** one function = one job — if you need "and" to describe it, split it
- **Immutability:** never mutate function arguments — return new values
- **No magic values:** named constants only
- **Booleans:** prefix with `is`, `has`, `can`, `should`
- **No silent catches:** always log or rethrow
- **No dead code:** no commented-out blocks, no unreachable branches

---

## TypeScript
- `strict: true` always
- No `any` — use `unknown` and narrow, or define a proper type
- No `as` casting without an explanatory comment
- `interface` for object shapes, `type` for unions/aliases
- `@ts-ignore` is banned

---

## Sizing
- Functions: ≤ 40 lines
- Files: ≤ 300 lines
- If a file needs to grow beyond that, it has more than one responsibility

---

## Naming
- Files: `camelCase` for utils/hooks, `PascalCase` for components
- Constants: `SCREAMING_SNAKE_CASE`
- Avoid abbreviations unless universal (`id`, `url`, `db`, `dto`)

---

## Structure
- Feature-first folders: `features/<name>/{components,hooks,utils,types.ts,index.ts}`
- Each feature exposes a public API via `index.ts` — no deep imports across features

---

## Backend (NestJS)
- Explicit return types on all public methods
- Use `Logger`, never `console.log`
- Typed custom exceptions — never throw raw strings

---

## Frontend (Next.js)
- Server Components by default — Client Components only when needed
- Optimistic UI for all mutations
- No `useEffect` for data fetching — use TanStack Query

---

## Git
- Commits: `type(scope): description` — `feat` `fix` `chore` `refactor` `docs` `test`
- One concern per PR — no bundled refactors with features
- No `TODO` without a linked issue
