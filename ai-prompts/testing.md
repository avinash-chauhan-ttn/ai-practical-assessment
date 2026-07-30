# Testing Prompts

> **SDD order:** test-strategy.md in design phase; Vitest suites in M2 *before* frontend status UI.

---

## Prompt 1: Derive test cases from acceptance criteria

**Prompt:**
```text
Read acceptance-criteria.md Testing section and FEAT-001 state machine rules.

Produce test plan across three Vitest files:
- stateMachine.test.js — 14 integration (supertest)
- stateMachine.unit.test.js — pure transition unit tests
- schemas.test.js — Zod validation

Format: file | describe | it | expected status/assertion. Approve before coding.
```

**AI Response Summary:** 27-case plan: 14 integration + 7 unit + 6 schema.

**Accepted:** Three-tier test layout  
**Changed:** Schema tests for Zod ↔ api-contract drift prevention  
**Rejected:** Integration-only — unit + schema add fast feedback

---

## Prompt 2: Implement Vitest integration tests

**Prompt:**
```text
Implement tests/stateMachine.test.js with Vitest + supertest (not node:test).

vitest.config.js: environment node, fileParallelism false (shared DB concern).
beforeEach: closeDb, delete test DB, re-seed, clear require cache, reload app.

Use expect() from Vitest. Map each it() to acceptance-criteria.md.
```

**AI Response Summary:** 14 integration tests; ESM test file with createRequire for CJS app.

**Accepted:** Vitest migration from initial node:test scaffold  
**Changed:** vitest.config.js fileParallelism: false  
**Rejected:** Parallel integration tests without isolation

---

## Prompt 3: Zod schema tests

**Prompt:**
```text
Add tests/schemas.test.js:

- parseCreateTicket: valid + coerce ids, reject empty title, reject invalid priority
- parseUpdateTicket: partial OK, empty object rejected
- parseCreateComment: empty message rejected

These guard schemas.js against api-contract drift.
```

**AI Response Summary:** 6 focused Zod tests.

**Accepted:** Schema test tier  
**Changed:** None  
**Rejected:** Testing validation only via HTTP — unit schema tests are faster

---

## Prompt 4: State machine unit tests

**Prompt:**
```text
Add tests/stateMachine.unit.test.js — import canTransition, getAllowedTransitions, isValidStatus directly.

No supertest, no DB. Table-driven valid/invalid transitions + terminal states.
```

**AI Response Summary:** 7 unit tests for pure module.

**Accepted:** Separates business rule tests from HTTP layer  
**Changed:** None  
**Rejected:** Duplicating every integration case as unit — only pure logic here

---

## Prompt 5: /review-state-machine audit

**Prompt:**
```text
/review-state-machine

Audit: data-model.md vs stateMachine.js vs all three test files vs TicketDetail dropdown.
Run pnpm test. Report gap table only.
```

**AI Response Summary:** All transitions covered; 29/29 pass; no gaps.

**Accepted:** Pre-submission gate  
**Changed:** None  
**Rejected:** N/A

---

## Prompt 6: ErrorBanner component tests

**Prompt (actual Cursor message):**
```text
add 2 RTL tests for ErrorBanner in tests/ErrorBanner.test.jsx:
1) 409 with allowedTransitions shows "Cannot change status from X to Y" and lists allowed moves
2) Zod validation details[] renders field messages

use happy-dom, vitest.setup.js with @testing-library/jest-dom
```

**AI Response Summary:** 2 component tests; suite now 29 tests.

**Accepted:** Component tests for 409 UX  
**Changed:** ESLint override for `tests/**/*.test.jsx`  
**Rejected:** Full page tests — integration + 2 component tests enough for Core

---

## Prompt 7: Record test results

**Prompt:**
```text
Run pnpm test. Write test-results.md:

- Vitest runner
- 4 files, 29 tests, 0 fail
- Breakdown: integration / schema / unit / component
- Note Zod schema tests validate api-contract alignment
```

**AI Response Summary:** test-results.md updated with Vitest output.

**Accepted:** Assessment artifact  
**Changed:** Added lint section (pnpm run lint)  
**Rejected:** Claiming full frontend E2E coverage — Stretch only

---

## Prompt 8: Update testing-strategy.mdc after isolation fix

**Prompt:**
```text
Tests failed earlier due to shared DB. Update .cursor/rules/testing-strategy.mdc:

- Vitest (not node:test)
- beforeEach + closeDb() pattern
- Four test files listed (including ErrorBanner.test.jsx)
- pnpm test && pnpm run lint before done
```

**AI Response Summary:** testing-strategy.mdc and debugging-notes.md updated.

**Accepted:** Rules match actual stack  
**Changed:** debugging-notes.md Issue 1  
**Rejected:** Disabling parallel runs globally without documenting why
