FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@latest --activate

# deps
FROM base AS deps
WORKDIR /app
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* .npmrc* ./
COPY apps/api/package.json ./apps/api/
RUN pnpm install --frozen-lockfile --filter @opensprint/api

# builder
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/api/node_modules ./apps/api/node_modules
COPY apps/api ./apps/api
RUN pnpm --filter @opensprint/api build

# runner
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nestjs

COPY --from=builder --chown=nestjs:nodejs /app/apps/api/dist ./dist
COPY --from=builder /app/apps/api/node_modules ./node_modules

USER nestjs
EXPOSE 3001
CMD ["node", "dist/main.js"]
