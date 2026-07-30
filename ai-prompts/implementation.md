# Implementation Prompts

> **SDD order:** Implementation starts only after FEAT-001 Approved + api-contract + Zod schemas + test-strategy. Use `/implement FEAT-001`.

---

## Prompt 1: Implement backend from spec (Zod + routes)

**Prompt:**
```text
/implement FEAT-001 — backend only.

Implement per FEAT-001 and api-contract.md:
- src/backend/stateMachine.js (pure transitions)
- src/backend/schemas.js (Zod — DTO source of truth)
- validation.js (thin parse wrappers)
- db.js, routes.js (use parsed.data from Zod, 409 on invalid transition)
- database/schema.sql, seed-data.sql, setup.js

Do not build frontend yet. Reject express-validator — Zod only.
```

**AI Response Summary:** Full backend with Zod safeParse before DB writes; PATCH checks canTransition; 400 returns details[] from Zod.

**Accepted:** Module split per FEAT-001; schemas.js as validation layer  
**Changed:** Added closeDb() in db.js for test isolation  
**Rejected:** express-validator — Zod per design decision

---

## Prompt 2: Vitest integration tests (before UI)

**Prompt:**
```text
Per test-strategy.md M2: implement tests/stateMachine.test.js with Vitest + supertest.

Cover test matrix — valid/invalid transitions (409 + allowedTransitions), CRUD, search, filter.
DATABASE_PATH=test DB, beforeEach: closeDb, re-seed, clear require cache.

pnpm test must pass before TicketDetail status dropdown.
```

**AI Response Summary:** 14 integration tests; migrated from node:test to Vitest (describe/it/expect).

**Accepted:** Vitest + supertest; test-first gate  
**Changed:** createRequire for loading CommonJS app in ESM test file  
**Rejected:** Running against dev tickets.db

---

## Prompt 3: Zod schema tests and state machine unit tests

**Prompt:**
```text
Add tests/schemas.test.js — Vitest tests for parseCreateTicket, parseUpdateTicket, parseCreateComment:
- valid payload + id coercion
- missing title, invalid priority
- empty PATCH body rejected

Add tests/stateMachine.unit.test.js — pure canTransition / getAllowedTransitions tests (no HTTP).
```

**AI Response Summary:** 6 schema tests + 7 unit tests; total suite 27 at that point (29 after ErrorBanner tests).

**Accepted:** Schema tests prove Zod ↔ api-contract alignment  
**Changed:** None  
**Rejected:** Skipping schema tests — cheap guard against validation drift

---

## Prompt 4: Frontend with Axios

**Prompt (actual Cursor message):**
```text
/implement FEAT-001 frontend only

pages from spec hierarchy. use axios in api.js not fetch — interceptor should throw Error with .status .details .body so ErrorBanner keeps working

status dropdown = current + allowedTransitions only
```

**AI Response Summary:** Three pages; Axios replaces fetch; same ErrorBanner contract.

**Accepted:** Axios interceptor pattern  
**Changed:** 300ms search debounce (documented in review-fixes.md)  
**Rejected:** Redux — local state sufficient

---

## Prompt 4b: TicketList broken imports (self-review)

**Prompt:**
```text
ticket list page blank — console: failed to resolve ./api from TicketList.jsx

should be ../api and ../components. fix only that file
```

**AI Response Summary:** Fixed import paths.

**Accepted:** Path fix  
**Rejected:** Restructuring pages folder — unnecessary

---

## Prompt 5: ESLint pass and hook fix

**Prompt:**
```text
Run pnpm run lint. Fix errors:

- Unused imports in server.js
- react-hooks/exhaustive-deps on TicketDetail loadTicket — use useCallback
- ESLint sourceType for tests/**/*.js as ESM

pnpm run lint should exit 0 (warnings OK). pnpm test still 29/29.
```

**AI Response Summary:** Fixed server.js, TicketDetail useCallback, eslint.config.mjs test override.

**Accepted:** lint + test as done criteria  
**Changed:** code-style.mdc updated with pnpm run lint  
**Rejected:** Disabling react-hooks rule — fix deps properly

---

## Prompt 6: Align with API errors matrix

**Prompt:**
```text
Review routes.js + Axios ErrorBanner against FEAT-001 API errors matrix:

POST 400 → Zod details[] → banner field messages
PATCH 409 → allowedTransitions in banner
Axios interceptor must attach .body on thrown Error

Tick acceptance-criteria.md checkboxes.
```

**AI Response Summary:** All rows satisfied; 409 message wording improved.

**Accepted:** End-to-end error path Zod → API → Axios → ErrorBanner  
**Changed:** TicketDetail reloads after failed PATCH  
**Rejected:** Toast library

---

## Prompt 7: Mark FEAT-001 Implemented

**Prompt:**
```text
FEAT-001 complete. Update spec Status: Implemented, tick acceptance-criteria.md.

Run pnpm test (29 pass) and pnpm run lint. Update test-results.md and candidate-info.md with Vitest, Zod, Axios, ESLint.
```

**AI Response Summary:** All Core AC satisfied; tooling documented.

**Accepted:** FEAT-001 → Implemented  
**Changed:** test-results.md reflects 4 test files / 29 tests  
**Rejected:** Stretch items ticked prematurely
