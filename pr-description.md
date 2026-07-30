# PR Description

## Summary

Implements the Core Support Ticket Management System: React frontend, Express API, SQLite persistence, status state machine with integration tests, and full lifecycle documentation.

## Features Implemented

- Ticket CRUD with validation
- Status state machine (Open → In Progress → Resolved → Closed, with Cancelled paths)
- Comments on tickets
- Keyword search and status filter
- Seeded users for assignee/creator selection

## Technical Changes

- `src/backend/` — Express API with SQLite via `node:sqlite`
- `src/frontend/` — React + Vite SPA
- `database/` — schema, seed data, setup script
- `tests/` — 14 integration tests for state machine and API

## Database Changes

- New tables: users, tickets, comments
- Seed data: 4 users, 3 tickets, 3 comments

## Testing Done

- `npm test` — 14/14 integration tests pass
- Manual UI walkthrough: create, list, search, filter, detail, update, comment, invalid transition

## AI Usage Summary

Cursor used for scaffolding, documentation templates, test structure, and debugging test isolation. State machine rules manually verified against spec.

## Screenshots / Demo Notes

Run `npm run dev` and open http://localhost:5173

## Known Limitations

- No authentication (Core scope)
- No pagination or priority/assignee filter (Stretch)
- Acting user selected via dropdown, not real session

## Future Improvements

- Auth with role-based access
- Pagination and advanced filters
- Unit tests for stateMachine module
- Docker + CI pipeline
