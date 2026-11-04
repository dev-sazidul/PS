# syntax=docker/dockerfile:1

FROM node:24-slim AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

# Dependencies. better-sqlite3 ships prebuilt Linux binaries, so no compiler is needed.
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_ values and the upload limit are fixed into the build.
ARG NEXT_PUBLIC_SITE_URL=http://localhost:3000
ARG NEXT_PUBLIC_SITE_NAME=FutureSolutionAI
ARG MAX_UPLOAD_MB=8
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL \
    NEXT_PUBLIC_SITE_NAME=$NEXT_PUBLIC_SITE_NAME \
    MAX_UPLOAD_MB=$MAX_UPLOAD_MB \
    STANDALONE_BUILD=1
RUN npm run build
# One-file seed script for the runtime image, which has no TypeScript tooling.
RUN npx esbuild scripts/seed.ts --bundle --platform=node --format=cjs --conditions=react-server \
      --external:better-sqlite3 --outfile=docker-build/seed.cjs

FROM base AS runner
ARG MAX_UPLOAD_MB=8
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    DATABASE_PATH=/app/data/fsolution.db \
    UPLOAD_DIR=/app/data/uploads \
    MAX_UPLOAD_MB=$MAX_UPLOAD_MB
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/docker-build/seed.cjs ./seed.cjs
COPY --chown=node:node docker/start.cjs ./start.cjs
# The database and uploads live here. Mount a volume so they survive container rebuilds.
RUN mkdir -p /app/data && chown node:node /app/data
VOLUME /app/data
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:3000/robots.txt').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
CMD ["node", "start.cjs"]
