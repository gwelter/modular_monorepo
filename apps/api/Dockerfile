# Build from the repository root: docker build -f apps/api/Dockerfile -t api .
FROM node:24-slim AS source
COPY --from=oven/bun:1.4.5-slim /usr/local/bin/bun /usr/local/bin/bun
RUN npm install --global pnpm@12.29.0
WORKDIR /repo

# Manifests first, so dependencies are only reinstalled when they change.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/api/package.json apps/api/
COPY packages/contracts/package.json packages/contracts/
COPY packages/typescript-config/package.json packages/typescript-config/
RUN pnpm install --frozen-lockfile --filter "@repo/api..."

COPY apps/api apps/api
COPY packages/contracts packages/contracts
COPY packages/typescript-config packages/typescript-config

# Used by docker-compose.yml. Compose Watch copies saved files in, and Bun reloads on change.
# Start Bun from the repository root: from apps/api it misses changes to the shared packages.
FROM source AS dev
EXPOSE 3000
CMD ["bun", "--watch", "apps/api/src/index.ts"]

FROM source AS build
RUN pnpm --filter @repo/api build

# The build bundles every dependency, so the runtime image needs no node_modules.
FROM oven/bun:1.4.5-slim
WORKDIR /app
COPY --from=build /repo/apps/api/dist ./
USER bun
EXPOSE 3000
CMD ["bun", "index.js"]
