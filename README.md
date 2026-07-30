# Support Ticket Management System

AI Capability Exercise — Core implementation with React frontend, Express API, and SQLite persistence.

## Prerequisites

- Node.js 22+ (uses built-in `node:sqlite`)
- pnpm 9+ (`corepack enable` or `pnpm install -g pnpm`)

## Quick Start

```bash
# Install dependencies (root workspace + frontend)
pnpm install

# Copy environment config
cp .env.example .env

# Initialize database
pnpm run db:setup

# Start backend (port 3001) and frontend (port 5173)
pnpm run dev
```

Open http://localhost:5173

## Run Tests

```bash
pnpm test
```

33 tests: 17 integration, 7 Zod schema, 7 unit, 2 ErrorBanner component.

```bash
pnpm run lint
pnpm run lint:fix
```

## Project Structure

```
ai-practical-assessment/
├── src/
│   ├── backend/          # Express API
│   └── frontend/         # React + Vite SPA
├── database/
│   ├── schema.sql
│   ├── seed-data.sql
│   └── setup.js
├── tests/
│   └── stateMachine.test.js
├── specs/
│   ├── features/FEAT-001-support-tickets-core.md
│   └── api/README.md
├── .cursor/
│   ├── rules/            # Reusable SDD workflow rules
│   ├── commands/         # /implement, /review-state-machine, etc.
│   └── skills/ticket-sdd/
└── *.md                  # Lifecycle artifacts
```

## Features

- Create, list, view, and update support tickets
- Add comments to tickets
- Keyword search and status filter
- Status state machine with server-side enforcement:
  - Open → In Progress, Cancelled
  - In Progress → Resolved, Cancelled
  - Resolved → Closed
- Input validation with meaningful error messages

## API

Base URL: `http://localhost:3001/api`

See [api-contract.md](./api-contract.md) for full endpoint documentation.

## Database

SQLite database at `database/tickets.db` (created by `pnpm run db:setup`).

See [database/setup-notes.md](./database/setup-notes.md) for details.

## Cursor SDD Commands

Reusable spec-driven development commands:

| Command | Purpose |
|---------|---------|
| `/implement FEAT-001` | Implement from feature spec |
| `/review-state-machine` | Audit transitions vs spec/tests |
| `/code-review` | Diff review → `.cursor/reviews/` |
| `/pr-description` | Generate `pr-description.md` |

See `tool-specific/cursor-workflow/cursor-rules-or-instructions.md` for the full adaptation map.

## Documentation

| Document | Purpose |
|----------|---------|
| [tool-workflow.md](./tool-workflow.md) | AI workflow across lifecycle (SDD from day one) |
| [ai-prompts/README.md](./ai-prompts/README.md) | Chronological prompt history index |
| [requirements-analysis.md](./requirements-analysis.md) | Requirement breakdown |
| [acceptance-criteria.md](./acceptance-criteria.md) | Core checklist |
| [reflection.md](./reflection.md) | Self-reflection |

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm run db:setup` | Create and seed database |
| `pnpm run dev` | Start API + frontend |
| `pnpm run dev:backend` | API only |
| `pnpm run dev:frontend` | Frontend only |
| `pnpm test` | Run all Vitest tests (33) |
| `pnpm run test:watch` | Vitest watch mode |
| `pnpm run lint` | ESLint (backend + frontend) |
| `pnpm run lint:fix` | ESLint with auto-fix |
