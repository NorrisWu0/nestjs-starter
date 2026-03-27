# nestjs-drizzle-starter

Production-ready NestJS REST API starter with Drizzle ORM, PostgreSQL, Zod validation, Pino structured logging, and Swagger docs.

## What's included

- **NestJS 11** — modular, opinionated Node.js framework
- **Drizzle ORM** — type-safe SQL query builder with migrations via `drizzle-kit`
- **Zod** via `nestjs-zod` — schema validation pipe, serializer interceptor, and typed response decorators
- **Pino** via `nestjs-pino` — structured JSON logging (pretty in dev, JSON in prod)
- **Swagger/OpenAPI** — auto-generated docs at `/docs`
- **Config validation** — Zod-validated env schema at startup (fail-fast)
- **Health checks** — `/healthz` (liveness) and `/readyz` (readiness with DB check)
- **Exception filters** — standardized HTTP and database error responses

## Prerequisites

- Node.js 20+
- pnpm (or npm/yarn)
- PostgreSQL

## Quick start

```bash
git clone https://github.com/your-username/nestjs-drizzle-starter my-app
cd my-app
cp .env.example .env   # fill in DATABASE_URL
pnpm install
pnpm db:push           # push schema to your database
pnpm dev
```

API: http://localhost:3000
Swagger: http://localhost:3000/docs

## Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start in watch mode |
| `pnpm build` | Compile TypeScript |
| `pnpm start` | Run compiled output |
| `pnpm db:generate` | Generate Drizzle migration files |
| `pnpm db:push` | Push schema directly to DB (dev only) |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run end-to-end tests |
| `pnpm lint` | Lint and auto-fix |

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port |
| `NODE_ENV` | `development` | `development` \| `production` \| `test` |
| `DATABASE_URL` | — | PostgreSQL connection string |

## Customization

1. Rename the app: update `"name"` in `package.json` and `setTitle(...)` in `src/main.ts`
2. Define your schema in `src/database/schema.ts`
3. Add feature modules under `src/` and register them in `AppModule`
4. Run `pnpm db:generate && pnpm db:push` after schema changes

## Project structure

```
src/
├── config/            # Zod-validated env config
├── database/          # Drizzle setup + schema
├── filters/           # Global exception filters
├── app.module.ts      # Root module
├── app.controller.ts  # Health + status endpoints
└── main.ts            # Bootstrap (Swagger, logging, port)
```

## License

MIT
