# Design Notes

## Architecture Overview

```
React (Vite) :5173  →  proxy /api  →  Express :3001  →  SQLite
```

Three layers: frontend SPA, REST API, SQLite persistence. No auth for Core.

## Frontend Design

- React Router: list (`/`), create (`/tickets/new`), detail (`/tickets/:id`)
- **Axios** API client in `api.js` with error interceptor
- Status dropdown limited to current + allowed transitions from API
- Error banner component handles validation and 409 transition errors

## Backend Design

- `stateMachine.js` — pure transition rules
- `schemas.js` — **Zod** DTOs and parsers
- `validation.js` — thin wrapper for route parsers
- `db.js` — SQLite queries via `node:sqlite`
- `routes.js` — REST endpoints, returns `allowedTransitions` on detail/update

## Database Design

See `data-model.md`. Foreign keys enabled. CHECK constraints on priority/status/role.

## Validation Strategy

- Request bodies parsed with **Zod** in `schemas.js` before DB write
- FK existence checked for user IDs
- Status transitions validated via `canTransition()` before update

## Error Handling Strategy

| Code | When |
|------|------|
| 400 | Validation failure, invalid filter |
| 404 | Ticket not found |
| 409 | Invalid status transition (includes allowed list) |
| 500 | Unexpected server error |

## Testing Strategy Link

See `test-strategy.md`. Mandatory integration tests cover state machine.
