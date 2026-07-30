# Reflection

## What I Built

I built a Support Ticket Management app for the AI capability exercise: create and track tickets, assign agents, comment, search/filter, and move tickets through a strict status lifecycle. The part I cared most about getting right was the **state machine** — the backend must reject illegal transitions (e.g. Open → Closed) with a 409 and tell the UI which moves are allowed.

Stack: React + Vite, Express, SQLite, Zod on the API, Axios on the frontend, Vitest for tests. Demo screenshots are in `docs/screenshots/` (see `docs/demo-walkthrough.md`).

## How I Used AI (across the lifecycle)

I did not start by asking Cursor to "build the app." I started by setting up **spec-driven development** — FEAT-001, api-contract, acceptance criteria — and only then implemented. That matches how I work on real projects: spec first, code second.

| Phase | What I actually did |
|-------|---------------------|
| Day 1 | Ported my SDD Cursor rules, wrote requirements + FEAT-001 + api-contract |
| Day 2 | Backend + state machine + Vitest integration tests **before** touching status UI |
| Day 3 | React pages, Axios client, fixed 409 error display after manual testing |
| Day 4 | Code review, synced docs, git commits, polish |

Cursor helped most with **boilerplate** (route structure, test file layout, doc templates). I owned the **judgment calls**: SQLite over Postgres for reviewer setup, Zod over express-validator, enforcing transitions only in `stateMachine.js`, and refusing to add auth for Core.

See `ai-prompts/` for prompts with what I accepted, changed, or rejected.

## What AI Helped With Most

- Scaffolding the repo layout to match the assessment structure quickly
- Drafting the API errors matrix and integration test cases for transitions
- Suggesting `beforeEach` DB reset when tests failed (I validated with `pnpm test`)

## What AI Got Wrong

1. **Shared test database** — First test run passed in isolation but failed in suite because ticket #1 was mutated. AI's initial tests didn't reset SQLite between cases. I added `closeDb()` + `beforeEach` re-seed (see `debugging-notes.md`, commit in api layer).

2. **`setDb` deleted during refactor** — While adding `closeDb()`, AI removed the `setDb` function but left the export. Tests crashed until I restored it.

3. **TicketList import paths** — Generated `./api` instead of `../api` in `pages/TicketList.jsx`. List page would not load until caught in review.

4. **Generic 409 message in UI** — Axios interceptor was fine, but TicketList passed only `e.message` to ErrorBanner, losing `body.allowedTransitions`. Fixed to pass the full error object.

5. **409 banner cleared immediately** — `loadTicket()` ran after `setError(err)` and reset error to null. Fixed order in `TicketDetail.jsx` (found while capturing screenshots).

I did **not** blindly accept generated code — I ran tests and clicked through the UI after each major change.

## How I Validated AI Output

- `pnpm test` after every backend change (now 33 tests including ErrorBanner component tests)
- `pnpm run lint` before considering a task done
- `/review-state-machine` — compared spec, code, and tests in one pass
- Manual check: Open ticket → try Closed → must see allowed transitions in red banner

## What I Would Improve Next

- **Stretch:** auth, pagination, filter by assignee/priority
- **CI:** GitHub Action running `pnpm test` + `pnpm run lint` on push
- **More RTL tests** for CreateTicket and TicketDetail flows

## Reusable Workflow

I already use spec-driven development in production; for this exercise I adapted it into:

- `specs/features/FEAT-001-support-tickets-core.md` — single entry point
- `.cursor/rules/` + `/implement`, `/review-state-machine`, `/code-review`
- Traceability: spec → `schemas.js` → `routes.js` → `tests/` → `acceptance-criteria.md`

The workflow is the deliverable as much as the app — see `tool-workflow.md` and `tool-specific/cursor-workflow/`.
