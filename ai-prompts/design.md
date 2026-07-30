# Design Prompts

> **SDD order:** Design artifacts are written *after* requirements / FEAT-001 draft, *before* `/implement FEAT-001`.

---

## Prompt 1: API contract from FEAT-001

**Prompt:**
```text
FEAT-001 is Approved. Draft api-contract.md from the feature spec and assessment Core API needs:

Endpoints: GET/POST tickets, GET/PATCH ticket by id, POST comment, GET users.
Document request/response shapes, validation rules, and error responses.

Critical: PATCH invalid status transition must be 409 with currentStatus, requestedStatus, allowedTransitions.
This contract is source of truth — Zod schemas in schemas.js will mirror these shapes.
```

**AI Response Summary:** Full REST contract with query params for search/status filter, 400 validation shape with `details[]`, 409 transition body.

**Accepted:** 409 response shape — drives routes.js, Zod schemas, and ErrorBanner  
**Changed:** Added `allowedTransitions` on GET /tickets/:id response for frontend dropdown  
**Rejected:** GraphQL — REST only per assessment

---

## Prompt 2: Zod schemas from API contract

**Prompt:**
```text
Design src/backend/schemas.js (Zod) from api-contract.md — before writing routes:

- createTicketSchema, updateTicketSchema (partial), createCommentSchema
- priority enum, user id coercion (string → number from JSON)
- parse helpers returning { success, data } or { success: false, errors: [{ field, message }] }

Zod is DTO source of truth. validation.js wraps parsers for routes. Document in design-notes.md Validation Strategy.
```

**AI Response Summary:** Zod schemas with trim(), min/max, coerce.number() for ids; formatZodErrors maps to API details[] shape.

**Accepted:** schemas.js separate from routes; same error shape as api-contract  
**Changed:** Same-status PATCH allowed via partial update schema  
**Rejected:** express-validator — one validation library (Zod)

---

## Prompt 3: Data model and canonical state machine

**Prompt:**
```text
Write data-model.md and database/schema.sql from FEAT-001:

Entities: User (seeded), Ticket, Comment.
Document the status state machine as the canonical diagram — must match FEAT-001 exactly.
Add CHECK constraints for priority and status enums in SQLite.

Link to api-contract.md for PATCH behavior. Do not write route handlers yet.
```

**AI Response Summary:** Entity tables, FK relationships, state machine diagram, CHECK constraints, indexes on status and ticket_id.

**Accepted:** Schema + data-model as paired artifacts  
**Changed:** Documented same-status PATCH as allowed (no-op) in data model  
**Rejected:** Storing allowedTransitions in DB — computed in application layer only

---

## Prompt 4: UI flow and Axios client design

**Prompt:**
```text
From FEAT-001 Components & hierarchy, write ui-flow.md and design the Axios client:

1. Ticket list — search, status filter, table
2. Create ticket — form, validation errors from 400 details[]
3. Ticket detail — status dropdown (allowedTransitions), 409 error UX, comments

api.js: Axios instance baseURL /api, response interceptor throws Error with .status, .details, .body for ErrorBanner.
No fetch in page components — Axios only via api.js.
```

**AI Response Summary:** Three routes, debounced search, Axios interceptor pattern, error banner behavior for 409 with allowed list.

**Accepted:** Axios as single HTTP boundary per architecture.mdc  
**Changed:** Added "reload ticket after failed transition" to reset dropdown state  
**Rejected:** Raw fetch in pages — centralize in api.js

---

## Prompt 5: Design notes and architecture alignment

**Prompt:**
```text
Write design-notes.md: architecture overview (React → Axios → Express → SQLite), Zod validation strategy, error handling (FEAT-001 API errors matrix), link to test-strategy.md.

Module map: stateMachine.js, schemas.js (Zod), validation.js, db.js, routes.js, api.js (Axios).
```

**AI Response Summary:** Three-layer diagram, Zod at API boundary, Axios on frontend.

**Accepted:** Layer map matching architecture.mdc  
**Changed:** Explicit rule: stateMachine.js must not import db or express  
**Rejected:** Repository pattern — too heavy for Core

---

## Prompt 6: Test strategy (Vitest tiers)

**Prompt:**
```text
Per SDD workflow: write test-strategy.md before implementation.

Tiers:
1. Integration — tests/stateMachine.test.js (Vitest + supertest), all transitions + CRUD/search
2. Unit — tests/stateMachine.unit.test.js (pure canTransition tests)
3. Schema — tests/schemas.test.js (Zod parse success/failure)

Map acceptance-criteria.md Testing items to concrete test files. beforeEach DB reset for integration suite.
```

**AI Response Summary:** Three test files, Vitest config, AC → test mapping table.

**Accepted:** Vitest as runner; schema tests validate Zod ↔ api-contract alignment  
**Changed:** Required beforeEach DB reset in strategy  
**Rejected:** node:test only — Vitest for unified runner + better DX

---

## Prompt 7: ESLint and Cursor rules

**Prompt:**
```text
Add eslint.config.mjs (flat config) for:
- src/backend/**/*.js (CommonJS)
- src/frontend/src/**/*.{js,jsx} (React + hooks)
- tests/**/*.js (ESM)

Update .cursor/rules/code-style.mdc: run pnpm test && pnpm run lint before claiming done.
```

**AI Response Summary:** ESLint 9 flat config with react, react-hooks, react-refresh plugins.

**Accepted:** lint script in package.json  
**Changed:** Separate ESLint sourceType for tests (ESM) vs backend (CJS)  
**Rejected:** Prettier-only — ESLint catches hook deps and unused vars

---

## Prompt 8: Cursor state-machine rule

**Prompt:**
```text
Add .cursor/rules/state-machine.mdc — enforce transitions via stateMachine.js, 409 shape matches api-contract.md, tests required for new transitions.

Reference FEAT-001 and data-model.md. Apply before PATCH handler implementation.
```

**AI Response Summary:** state-machine.mdc with allowed transitions, 409 body, files that must stay in sync.

**Accepted:** Rule globs on src/backend and tests/  
**Changed:** Added schemas.js to sync list when request shapes change  
**Rejected:** Frontend-only transition validation — backend is authoritative
