# Final AI Usage Summary

## Tool

Cursor — spec-driven development from project start, adapted from my usual production SDD practice.

## Timeline

| Day | Focus |
|-----|-------|
| 1 | SDD bootstrap, FEAT-001, requirements, api-contract, data-model |
| 2 | Backend + Zod schemas + Vitest integration tests (before UI) |
| 3 | React + Axios frontend, debug 409 UX, schema/unit tests |
| 4 | Code review, git commits, doc sync, ErrorBanner tests |

## Lifecycle Coverage

| Activity | Artifact | Prompts |
|----------|----------|---------|
| SDD setup | `.cursor/`, `specs/FEAT-001` | `ai-prompts/planning.md` |
| Requirements | `requirements-analysis.md` | planning P2 |
| Design | `api-contract.md`, `schemas.js` design | `ai-prompts/design.md` |
| Implement | `src/backend/`, `src/frontend/` | `ai-prompts/implementation.md` |
| Test | `tests/` (33 tests) | `ai-prompts/testing.md` |
| Debug | `debugging-notes.md` | `ai-prompts/debugging.md` |
| Review | `code-review-notes.md` | `ai-prompts/code-review.md` |
| Document | `reflection.md`, `tool-workflow.md` | `ai-prompts/documentation.md` |

## Key Decisions I Owned

- SDD first — no routes until FEAT-001 Approved
- SQLite for zero-config reviewer setup
- Zod as DTO source of truth (`schemas.js`)
- Axios with error interceptor (not raw fetch)
- Vitest for integration + unit + schema + component tests
- Integration tests before TicketDetail status dropdown
- `beforeEach` DB reset after diagnosing flaky tests
- Six logical git commits for traceable history

## What AI Got Wrong (corrected)

| Issue | Fix | Evidence |
|-------|-----|----------|
| Shared test DB | `closeDb()` + `beforeEach` re-seed | `debugging-notes.md`, git history |
| Removed `setDb` | Restored function | debugging-notes Issue 2 |
| TicketList wrong imports | `../api`, `../components` | code review C2 |
| 409 UX lost on list | Pass full error to ErrorBanner | `TicketList.jsx` |
| Stale docs (14 tests) | Synced to 29 tests | this file, pr-description |

## Responsible AI Practices

- No secrets in repo (`.env.example` only)
- Validated every transition against `data-model.md`
- Rejected Redux, JWT, Prisma for Core scope
- Documented accept/change/reject in prompt history

## Traceability chain

```
requirements-analysis.md
  → specs/features/FEAT-001-support-tickets-core.md
    → api-contract.md + src/backend/schemas.js (Zod)
      → src/backend/stateMachine.js + routes.js
        → tests/ (33 pass: integration, unit, schema, component)
          → acceptance-criteria.md ✓
```
