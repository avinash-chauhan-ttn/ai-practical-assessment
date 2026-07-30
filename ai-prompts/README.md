# AI Prompt History — SDD Development Flow

This folder documents prompts grouped by lifecycle activity. **Order reflects spec-driven development from day one** — not code-first with docs added later.

## Tech stack (referenced throughout prompts)

| Tool | Role |
|------|------|
| **Zod** | Backend request validation (`schemas.js`) — DTO source of truth |
| **Axios** | Frontend HTTP client (`api.js`) — error interceptor |
| **Vitest** | Test runner — integration, unit, schema tests |
| **ESLint** | Lint backend, frontend, tests |
| **supertest** | HTTP assertions in integration tests |

## Chronological flow

```
1. planning.md      → SDD bootstrap, requirements, FEAT-001, tooling decisions
2. design.md        → api-contract, Zod schemas, ui-flow, Vitest strategy, ESLint
3. implementation.md → backend (Zod) → Vitest tests → frontend (Axios) → lint
4. testing.md       → integration + unit + schema tests, /review-state-machine
5. debugging.md     → DB isolation, Vitest migration, Axios 409, ESLint hooks
6. code-review.md   → /code-review, self-review before submission
7. documentation.md → lifecycle artifacts, tool-workflow, pr-description
```

## SDD gates (enforced throughout)

| Gate | Rule |
|------|------|
| No code before spec | FEAT-001 Draft → review → Approved → `/implement` |
| Contract → Zod | `api-contract.md` before `schemas.js` before `routes.js` |
| Tests before status UI | Vitest passes before TicketDetail dropdown |
| Lint before done | `pnpm run lint` + `pnpm test` |
| Review before PR | `/code-review` → `/pr-description` |

## Cursor commands used

- `/implement FEAT-001` — implementation.md
- `/review-state-machine` — testing.md, code-review.md
- `/code-review` — code-review.md
- `/pr-description` — documentation.md

## For reviewers

Each prompt entry includes: **prompt text**, **AI response summary**, **accepted / changed / rejected** — showing iteration and judgment, not copy-paste.
