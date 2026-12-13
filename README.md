# My App

TypeScript monorepo with a Bun + Hono API, a React web app and an Expo mobile app. The stack and the
reasons behind it are in [Architecture.md](Architecture.md).

## Start a new project from this template

```sh
bun scripts/rename-project.ts acme-store com.acme.store   # names, database, bundle id
cp .env.example .env
pnpm install
pnpm turbo db:up && pnpm turbo db:migrate
pnpm turbo dev                                            # API on :3000, web on :5173
pnpm turbo dev:mobile                                     # Expo, in a second terminal
```

You need Node 24.3+, Bun 1.4.5+, pnpm 12 and Docker. Port 5432 already taken? Change `POSTGRES_PORT`
and `DATABASE_URL` in `.env`.

Internal packages are named `@repo/*` and never need renaming.

## Commands

Every script runs through Turborepo, which first builds whatever the task depends on, or restores it
from cache. The root `package.json` has no scripts. With turbo installed globally
(`pnpm add --global turbo`) you can drop the `pnpm` prefix.

| Command                                       | What it does                                              |
| --------------------------------------------- | --------------------------------------------------------- |
| `pnpm turbo dev`                              | API (in Docker) and web app, with the API types current   |
| `pnpm turbo dev:mobile`                       | Expo                                                      |
| `pnpm turbo format:check lint typecheck test` | Everything to run before pushing                          |
| `pnpm turbo lint:fix`                         | Fix lint problems (`pnpm turbo format` formats)           |
| `pnpm turbo test:integration`                 | Repository tests against the test database, rolled back   |
| `pnpm turbo test:e2e`                         | Playwright, with its own API and web app                  |
| `pnpm turbo build`                            | Build the API and the web app                             |
| `pnpm turbo bundle`                           | Export the mobile JavaScript bundles                      |
| `pnpm turbo db:up`                            | Start Postgres in Docker (`db:down` stops it and the API) |
| `pnpm turbo db:generate`                      | Create a SQL migration from the Drizzle schema            |
| `pnpm turbo db:migrate`                       | Apply migrations                                          |
| `pnpm turbo db:studio`                        | Open Drizzle Studio                                       |

Add `--filter=@repo/web` to run a task for one package and its dependencies. Arguments for the script
itself go after `--`.

Tasks open in turbo's terminal UI. To type into one, for example Expo shortcuts or Drizzle's rename
questions, select it and press `i`. `Ctrl+Z` goes back to the task list.

Integration and end-to-end tests need Postgres running (`db:up`). They use their own database, named
like the one in `DATABASE_URL` plus `_test`, which is created and migrated automatically. End-to-end
tests start the API on :3100 and the web app on :5174, so `dev` can keep running. Before the first
run, install the browser with `pnpm --filter @repo/web exec playwright install chromium`.

## Layout

| Path                     | Contents                                                     |
| ------------------------ | ------------------------------------------------------------ |
| `apps/api`               | Hono API: `routes` → `service` → `repository` per module     |
| `apps/web`               | React, Vite, TanStack Router, shadcn/ui                      |
| `apps/mobile`            | Expo, Expo Router, NativeWind                                |
| `packages/contracts`     | Zod schemas and DTOs shared by the API and both clients      |
| `packages/api-client`    | Typed Hono RPC client and `ApiError`                         |
| `packages/queries`       | TanStack Query options and hooks                             |
| `packages/state`         | Zustand stores, with storage injected per platform           |
| `packages/design-tokens` | Colors and sizes, written in TypeScript and generated as CSS |
| `packages/utils`         | Shared helpers                                               |
| `packages/*-config`      | TypeScript, oxlint and oxfmt settings                        |

## Add a feature

`users` is a complete example. Copy its shape:

1. **Contract:** schemas in `packages/contracts/src/<feature>.ts`.
2. **Table:** `apps/api/src/db/schema/<feature>.ts`, then
   `pnpm turbo db:generate -- --name=<change>`. Review and commit the SQL.
3. **API:** `apps/api/src/modules/<feature>/`. Wire the service in `src/index.ts` and chain the
   routes in `src/app.ts`.
4. **Hooks:** `packages/queries/src/<feature>.ts`.
5. **Screens:** `apps/web/src/features/<feature>` and `apps/mobile/src/features/<feature>`.

Web components come from shadcn: `cd apps/web && pnpm dlx shadcn@latest add dialog`.

After editing `packages/design-tokens/src`, run `pnpm turbo build:tokens` and commit
`tokens.css`. `dev` and `build` also regenerate it when they start.

## Things to know

- **In development the API runs in Docker and reloads on save.** Compose Watch copies changes from
  `apps/api/src` and `packages/contracts/src` into the container, and rebuilds the image when
  `pnpm-lock.yaml` changes. If the API starts using another workspace package, add it to
  `apps/api/Dockerfile` and to `develop.watch` in `docker-compose.yml`. Restart `dev` after editing
  `.env`.
- **The development API always uses the Compose Postgres.** `DATABASE_URL` in `.env` is for commands
  that run on your machine: migrations, Drizzle Studio and tests (which add `_test` to its name).
- **Client types come from the API's generated declarations.** `pnpm turbo dev` keeps them current.
  If the editor shows stale routes, run `pnpm turbo build:types`.
- **Never break a released route.** Mobile builds in the wild keep calling `/v1`, so add fields or add
  `/v2`.
- **React, React Native and TypeScript versions follow the Expo SDK.** Upgrade with
  `pnpm --filter @repo/mobile exec expo install --fix`, then match the catalog in
  `pnpm-workspace.yaml`.
- **Mobile uses Tailwind 3, web uses Tailwind 4.** NativeWind 4 requires it. Both read the same
  tokens.
- **pnpm refuses packages published less than a day ago.** If an install fails for that reason, use
  the previous version or wait.

## Deploy

- **API:** `docker build -f apps/api/Dockerfile -t api .`. Set `DATABASE_URL` and `CORS_ORIGINS`.
  Probes are `/health` and `/health/ready`.
- **Migrations:** run the _Migrate database_ workflow before deploying the API.
- **Web:** `pnpm turbo build --filter=@repo/web` with `VITE_API_URL` set, then host
  `apps/web/dist` as a single-page app (fall back to `index.html`).
- **Mobile:** run `eas init` in `apps/mobile`, set `EXPO_PUBLIC_API_URL` in each EAS environment, then
  `eas build`.

Authentication is not included. The API client already sends the token stored by
`apps/mobile/src/lib/access-token.ts`, if there is one.
