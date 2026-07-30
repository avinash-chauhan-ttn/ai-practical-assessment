# Database Setup Notes

## Choice: SQLite

SQLite was chosen for zero-configuration local development. It satisfies the persistence requirement (data survives restart) and keeps setup simple for reviewers.

## Files

| File | Purpose |
|------|---------|
| `schema.sql` | Table definitions, constraints, indexes |
| `seed-data.sql` | Sample users, tickets, and comments |
| `setup.js` | Node script to create and seed the database |
| `tickets.db` | Generated database file (gitignored) |

## Setup

```bash
pnpm run db:setup
```

Or manually:

```bash
node database/setup.js
```

## Environment

Copy `.env.example` to `.env` and adjust `DATABASE_PATH` if needed (default: `./database/tickets.db`).

## Schema Overview

- **users** — seeded only; roles: admin, agent, user
- **tickets** — title, description, priority, status, assignee, creator, timestamps
- **comments** — linked to tickets with cascade delete

Status values are enforced at the DB level via CHECK constraints; business rules for transitions are enforced in application code.
