# FEAT-001: Support Tickets — Core

**Status:** Implemented  
**Project:** AI Capability Exercise — Support Ticket Management System

## Problem

Internal users need to create, track, assign, comment on, and search support tickets. Status must follow a strict lifecycle; invalid transitions must be rejected by the backend and surfaced clearly in the UI.

## User stories

- As an **internal user**, I create a ticket with title, description, priority, and optional assignee.
- As an **internal user**, I list tickets and filter by keyword and status.
- As an **internal user**, I open a ticket, update fields, change status through valid transitions only, and add comments.
- As the **system**, I reject invalid status transitions with HTTP 409 and allowed transitions.

## Source of truth (cross-links)

| Artifact | Path |
|----------|------|
| Requirements | `requirements-analysis.md` |
| Acceptance criteria | `acceptance-criteria.md` |
| API contract | `api-contract.md` |
| Data model | `data-model.md` |
| UI flow | `ui-flow.md` |
| Test strategy | `test-strategy.md` |

## Status state machine (mandatory)

```
Open         → In Progress, Cancelled
In Progress  → Resolved, Cancelled
Resolved     → Closed
Closed       → (terminal)
Cancelled    → (terminal)
```

Invalid transitions → **409** with `currentStatus`, `requestedStatus`, `allowedTransitions`.

## Acceptance criteria

See `acceptance-criteria.md` for the full checklist. Core highlights:

- [x] Create ticket via UI
- [x] List tickets from database
- [x] Ticket detail with comments
- [x] Update fields and reassign
- [x] Valid status transitions only; invalid rejected (409)
- [x] Keyword search and status filter
- [x] Data persists after restart
- [x] Backend validation on required fields
- [x] State-machine integration tests pass

## API errors matrix

| Endpoint | Case | Server | Client UX |
|----------|------|--------|-----------|
| `POST /api/tickets` | Missing title/description/priority | 400 + `details` | Error banner with field messages |
| `POST /api/tickets` | Invalid user id | 400 | Error banner |
| `PATCH /api/tickets/:id` | Invalid transition | 409 + `allowedTransitions` | Error banner: cannot change from X to Y; lists allowed |
| `PATCH /api/tickets/:id` | Ticket not found | 404 | Error banner |
| `GET /api/tickets` | Invalid status filter | 400 | Error banner |
| `POST /api/tickets/:id/comments` | Empty message | 400 + `details` | Error banner |

Network/offline: show generic fetch error in banner.

## Components & hierarchy (frontend)

```
App.jsx
├── TicketList.jsx      — search, status filter, table
├── CreateTicket.jsx    — create form
└── TicketDetail.jsx    — edit form, status dropdown (allowed only), comments

Shared: api.js (Axios), components.jsx (StatusBadge, PriorityBadge, ErrorBanner)
```

## Backend modules

```
src/backend/
├── stateMachine.js   — pure transition rules
├── schemas.js        — Zod request schemas (DTO source of truth)
├── validation.js     — parser wrappers for routes
├── db.js             — SQLite access
├── routes.js         — REST handlers
└── server.js         — Express app
```

## Tests

Mandatory: `tests/stateMachine.test.js` — all valid/invalid transitions + CRUD/search/filter.

Run: `pnpm test` (Vitest — integration + unit + Zod schema tests)

## Out of scope (Core)

- Authentication / JWT
- User CRUD UI
- Pagination, priority/assignee filter (Stretch)
