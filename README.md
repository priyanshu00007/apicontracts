# Projector & Bunker Control System

REST API for managing physical projector devices and their bunker environments. Built with TypeScript, Express 5, and MySQL.

## Features

- **Bunkers** — CRUD for bunker environments (name, location, capacity, status)
- **Projectors** — CRUD for projector devices (name, model, serial, IP, lamp hours, status)
- **Relations** — Bunker has many projectors; projector belongs to one bunker (foreign key)
- **Validation** — Request validation on every endpoint, automatic 400 responses
- **Database** — MySQL with auto-created schema and demo seed data

## Quick Start

```bash
npm install
npm run dev      # runs via ts-node on port 5001
# or
npm run build && npm start  # compile to dist/ and run
```

Prerequisites: MySQL running on localhost:3306 (or configure via `.env`).

Health check: `GET http://localhost:5001/api/health`

## API Endpoints

### Bunkers

| Method | Path | Body | Response |
|--------|------|------|----------|
| GET | `/api/bunkers` | — | `BunkerWithCount[]` |
| POST | `/api/bunkers` | `CreateBunker` | `{ message, id }` (201) |
| GET | `/api/bunkers/:id` | — | `BunkerWithProjectors` |
| PUT | `/api/bunkers/:id` | `UpdateBunker` | `{ message }` |
| DELETE | `/api/bunkers/:id` | — | `{ message }` |

### Projectors

| Method | Path | Body | Response |
|--------|------|------|----------|
| GET | `/api/projectors` | — | `ProjectorWithBunker[]` |
| POST | `/api/projectors` | `CreateProjector` | `{ message, id }` (201) |
| GET | `/api/projectors/:id` | — | `ProjectorWithBunker` |
| PUT | `/api/projectors/:id` | `UpdateProjector` | `{ message }` |
| DELETE | `/api/projectors/:id` | — | `{ message }` |

**Error responses:** `400` (validation), `404` (not found), `409` (serial conflict), `500` (server)

## Project Structure

```
projector/
├── server.ts                 # Express app entry (DB init, seed, middleware)
├── config/
│   └── db.ts                 # MySQL connection pool
├── routes/
│   ├── bunkers.ts            # Bunker route definitions
│   └── projectors.ts         # Projector route definitions
├── controllers/
│   ├── bunkerController.ts
│   └── projectorController.ts
├── services/
│   ├── bunkerService.ts      # Business logic, cross-entity enrichment
│   └── projectorService.ts
├── models/
│   ├── Bunker.ts             # SQL CRUD for bunkers
│   └── Projector.ts          # SQL CRUD for projectors
├── validators/
│   ├── bunker.ts
│   ├── projector.ts
│   └── id.ts                 # :id param validation
├── middleware/
│   └── asyncHandler.ts       # Async error wrapper
├── types/
│   └── shared.ts             # TypeScript interfaces
├── seed.ts                   # Table creation + demo data
├── apicontracts/
│   └── api-contract.yaml     # OpenAPI 3.0 spec
├── .env
├── tsconfig.json
└── package.json
```

## Architecture

```
Request → Validator → Controller → Service → Model (MySQL) → Response
```

- **Validators** — Manual field checks (string length, integer, enum) with 400 on failure
- **Controllers** — Handle HTTP, call services, format responses
- **Services** — Business logic, cross-entity enrichment (bunker gets projector count, projector gets bunker name)
- **Models** — Raw SQL queries via `mysql2/promise`
- **Types** — `types/shared.ts` — single source of truth for request/response shapes

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run with `ts-node` (hot reload via nodemon) |
| `npm run build` | Compile TypeScript → `dist/` |
| `npm start` | Run compiled `dist/server.js` |

## Database

MySQL tables auto-created on first startup via `seed.ts`:
- `bunkers` — id, name, location, capacity, status
- `projectors` — id, name, model, serial_number, status, bunker_id (FK), ip_address, lamp_hours

8 demo projectors and 3 demo bunkers seeded on first run (idempotent).

## Tech Stack

- **Runtime:** Node.js 20+
- **Framework:** Express 5
- **Database:** MySQL via mysql2/promise
- **Language:** TypeScript 5 (strict mode)
- **Dev:** ts-node, nodemon, tsc
- **Security:** helmet, cors
