# PR Description

## Summary

Core Support Ticket Management System: React + Express + SQLite, Zod validation, Axios client, status state machine with Vitest coverage, and full SDD lifecycle artifacts.

## Features Implemented

- Ticket CRUD with Zod-validated API
- Status state machine (Open → In Progress → Resolved → Closed; Cancelled paths)
- Comments on tickets
- Keyword search and status filter
- Seeded users for assignee/creator dropdowns
- Invalid transition UX with allowed transitions in error banner

## Technical Changes

- `src/backend/` — Express, `node:sqlite`, `schemas.js` (Zod), `stateMachine.js`
- `src/frontend/` — React + Vite, Axios `api.js`, three pages
- `database/` — schema, seed, setup script
- `tests/` — 29 Vitest tests (integration, unit, schema, component)
- `eslint.config.mjs` — ESLint for backend, frontend, tests
- `.cursor/` — SDD rules, commands, prompt history

## Database Changes

- Tables: `users`, `tickets`, `comments`
- Seed: 4 users, 3 tickets, 3 comments
- Run: `pnpm run db:setup`

## Testing Done

```bash
pnpm test   # 29/29 pass
pnpm run lint   # 0 errors
```

| Suite | File | Tests |
|-------|------|-------|
| Integration | `stateMachine.test.js` | 14 |
| Unit | `stateMachine.unit.test.js` | 7 |
| Zod schema | `schemas.test.js` | 6 |
| Component | `ErrorBanner.test.jsx` | 2 |

Manual walkthrough: see `docs/demo-walkthrough.md`

## AI Usage Summary

Cursor with spec-driven workflow: FEAT-001 and api-contract before code, `/implement FEAT-001`, tests before status UI. I corrected AI mistakes (test DB isolation, wrong imports, 409 error shape). Prompt history in `ai-prompts/`.

## Screenshots / Demo Notes

**Quick start:** `pnpm run dev` → http://localhost:5173

**Documented walkthrough:** [docs/demo-walkthrough.md](docs/demo-walkthrough.md)

**Screenshots** (capture and add to `docs/screenshots/`):

| File | What to show |
|------|----------------|
| `01-ticket-list.png` | Ticket list with search + status filter |
| `02-create-ticket.png` | Create form filled |
| `03-ticket-detail.png` | Detail view with comments |
| `04-invalid-transition.png` | 409 error banner with allowed transitions |
| `05-search-filter.png` | Filtered results (e.g. "In Progress") |

## Known Limitations

- No authentication (Core scope)
- No pagination or priority/assignee filter (Stretch)
- Acting user via dropdown, not session

## Future Improvements

- Auth with role-based access
- Pagination and advanced filters
- CI pipeline (GitHub Actions)
- Docker Compose for one-command setup
