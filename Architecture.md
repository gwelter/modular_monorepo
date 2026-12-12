# **Chosen Tech Stack — Bun + Hono**

A full-stack TypeScript monorepo with a shared backend for web and mobile applications, end-to-end type safety through Hono RPC, and shared validation and data-fetching logic.

## **1. Backend**

| Responsibility       | Technology       |
| -------------------- | ---------------- |
| Language             | TypeScript       |
| Runtime              | Bun              |
| HTTP framework       | Hono             |
| API architecture     | REST             |
| Type-safe API client | Hono RPC (`hc`)  |
| Request validation   | Zod              |
| Architecture         | Modular Monolith |
| Unit testing         | Bun Test         |

## **2. Database**

| Responsibility         | Technology     |
| ---------------------- | -------------- |
| Database               | PostgreSQL     |
| ORM / Query builder    | Drizzle ORM    |
| Migration generation   | Drizzle Kit    |
| Migration execution    | Drizzle Kit    |
| Database driver        | Bun SQL        |
| Connection pooling     | Bun SQL        |
| Database management UI | Drizzle Studio |

## **3. Web application**

| Responsibility                   | Technology      |
| -------------------------------- | --------------- |
| Framework                        | React           |
| Language                         | TypeScript      |
| Build tool                       | Vite            |
| Routing                          | TanStack Router |
| Styling                          | Tailwind CSS    |
| UI component library             | shadcn/ui       |
| Remote data fetching and caching | TanStack Query  |
| Global client state              | Zustand         |
| Local component state            | React Hooks     |
| Form management                  | React Hook Form |
| Form validation                  | Zod             |

## **4. Mobile application**

| Responsibility                   | Technology       |
| -------------------------------- | ---------------- |
| Framework                        | React Native     |
| Platform / Toolchain             | Expo             |
| Language                         | TypeScript       |
| Routing                          | Expo Router      |
| Styling                          | NativeWind       |
| Remote data fetching and caching | TanStack Query   |
| Global client state              | Zustand          |
| Local component state            | React Hooks      |
| Form management                  | React Hook Form  |
| Form validation                  | Zod              |
| Secure credential storage        | Expo SecureStore |
| Build and distribution           | Expo EAS         |

## **5. Infrastructure & development tools**

| Responsibility       | Technology      |
| -------------------- | --------------- |
| Package manager      | pnpm            |
| Monorepo management  | pnpm Workspaces |
| Task orchestration   | Turborepo       |
| Containerization     | Docker          |
| Local infrastructure | Docker Compose  |
| CI/CD                | GitHub Actions  |
| Version control      | Git             |
| Linting              | oxlint          |
| Formatting           | Oxfmt           |

## **6. Architecture overview**

**Web application**

React + ViteTailwind + shadcn/uiTanStack Router

**Mobile application**

React Native + ExpoNativeWindExpo Router

Shared TypeScript packages

TanStack Query

Zustand

React Hook Form

Zod schemas

Types & DTOs

Design tokens

Utilities

Hono RPC client

Type-safe HTTP / JSON

## **Bun + Hono Backend**

Modular monolith

**Hono**

Routes, controllers and middleware

**Zod**

Request validation

**Services**

Business logic and use cases

**Repositories**

Persistence abstraction

**Drizzle ORM**

Type-safe queries

**Bun SQL**

Database driver and connection pool

**Drizzle Kit**

SQL migrations

**PostgreSQL**

Source of truth

pnpm Workspaces · Turborepo · Docker · GitHub Actions

## **7. Monorepo folder structure**

```
project/
├── apps/
│   ├── api/                    # Bun + Hono
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   ├── users/
│   │   │   │   │   ├── users.routes.ts
│   │   │   │   │   ├── users.service.ts
│   │   │   │   │   └── users.repository.ts
│   │   │   │   └── auth/
│   │   │   ├── db/
│   │   │   │   ├── schema/
│   │   │   │   └── index.ts
│   │   │   ├── middleware/
│   │   │   ├── config/
│   │   │   ├── app.ts
│   │   │   └── index.ts
│   │   ├── migrations/
│   │   ├── tests/
│   │   ├── drizzle.config.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── web/                    # React + Vite
│   └── mobile/                 # React Native + Expo
│
├── packages/
│   ├── api-client/             # Hono RPC
│   ├── contracts/              # Zod schemas and DTOs
│   ├── queries/                # TanStack Query hooks
│   ├── state/                  # Shared Zustand stores
│   ├── utils/                  # Shared utilities
│   ├── design-tokens/          # Colors, typography, spacing
│   ├── ox(lint|fmt)-config/
│   └── typescript-config/
│
├── .github/
│   └── workflows/
├── docker-compose.yml
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── turbo.json
├── bun.lock
└── README.md
```

## **8. Architectural decisions**

| Decision                   | Chosen approach                                     |
| -------------------------- | --------------------------------------------------- |
| Programming language       | TypeScript throughout                               |
| Backend architecture       | Modular monolith                                    |
| Repository strategy        | Monorepo                                            |
| API contract               | Inferred through Hono RPC                           |
| Database strategy          | Single PostgreSQL database                          |
| Migration strategy         | Generate, review, commit and execute SQL migrations |
| Business logic             | Backend services                                    |
| Validation                 | Shared Zod schemas, enforced by backend             |
| Frontend code sharing      | Hooks, contracts, API clients and utilities         |
| UI code sharing            | Independent UI components, shared design tokens     |
| Deployment                 | Independently deployable applications               |
| Production migrations      | Dedicated CI/CD deployment job                      |
| API backward compatibility | Maintain compatibility with older mobile builds     |
| Logging                    | Pino                                                |
| End-to-end web testing     | Playwright                                          |
| Web component testing      | Vitest + Testing Library                            |

## **9. What is intentionally out of scope**

To avoid unnecessary complexity at the beginning:

- OpenAPI / Swagger
- Orval and API client code generation
- Microservices
- GraphQL
- Kubernetes
- Redis
- Message queues
- Event-driven architecture
- Shared web/mobile UI component library

These can be introduced later if the product requires them.

## **10. Decisions still pending**

These are the main areas we haven't explicitly settled yet.

| Responsibility            | Suggested options                   |
| ------------------------- | ----------------------------------- |
| Authentication            | Better Auth                         |
| Authorization             | RBAC / Custom permissions           |
| Mobile component testing  | Jest + React Native Testing Library |
| End-to-end mobile testing | Maestro                             |
| Object storage            | AWS S3                              |
| Transactional emails      | Resend                              |
| Error tracking            | Sentry                              |
| Observability             | OpenTelemetry                       |
| Cloud infrastructure      | AWS                                 |
| Infrastructure as code    | Terraform                           |

I've included TanStack Router, Expo Router and some development tooling as defaults. Authentication, infrastructure and the other pending items are suggestions rather than finalized decisions.

## **Final stack at a glance**

**Backend**

Bun

Hono

TypeScript

Zod

**Database**

PostgreSQL

Drizzle ORM

Drizzle Kit

Bun SQL

**API & state management**

Hono RPC

TanStack Query

Zustand

React Hook Form

**Web**

React

Vite

TanStack Router

Tailwind CSS

shadcn/ui

**Mobile**

React Native

Expo

Expo Router

NativeWind

EAS

**Infrastructure & tooling**

pnpm Workspaces

Turborepo

Docker

Docker Compose

GitHub Actions

Oxlint

Oxfmt

This architecture prioritizes **developer productivity, type safety, maintainability and minimal infrastructure complexity**, while leaving enough room for the product to grow without requiring an architectural rewrite.
