FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.14.4 --activate

# ── deps ─────────────────────────────────────────────────────────────────────
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml .npmrc ./
COPY apps/api/package.json ./apps/api/
COPY packages/db/package.json ./packages/db/
COPY packages/ui/package.json ./packages/ui/
RUN pnpm install --frozen-lockfile --filter @opensprint/api...

# ── builder ───────────────────────────────────────────────────────────────────
FROM deps AS builder
COPY apps/api ./apps/api
COPY packages/db ./packages/db
RUN pnpm --filter @opensprint/api exec prisma generate
RUN pnpm --filter @opensprint/api build

# ── runner ────────────────────────────────────────────────────────────────────
FROM node:22-alpine AS runner
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nestjs

# Mirror the monorepo layout so pnpm symlinks resolve correctly
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder --chown=nestjs:nodejs /app/apps/api/dist ./apps/api/dist

USER nestjs
WORKDIR /app/apps/api
EXPOSE 3001
CMD ["node", "dist/main.js"]
