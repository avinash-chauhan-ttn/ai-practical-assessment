# Code Review Prompts

> **SDD order:** Review after implementation, before pr-description.md. Use `/code-review` and `/review-state-machine` per the project's SDD workflow.

---

## Prompt 1: State machine audit (spec vs code)

**Prompt:**
```text
/review-state-machine

Compare canonical rules in:
- data-model.md
- specs/features/FEAT-001-support-tickets-core.md
- src/backend/stateMachine.js
- tests/stateMachine.test.js, tests/stateMachine.unit.test.js, tests/schemas.test.js
- src/backend/schemas.js (Zod)
- src/frontend/src/api.js (Axios)

Gap table only. Then run npm test (27 tests).
```

**AI Response Summary:** All transitions aligned; Zod schemas match api-contract; 27/27 Vitest pass; Axios 409 reaches ErrorBanner.

**Accepted:** No code changes needed  
**Changed:** None  
**Rejected:** N/A

**Logged:** Summary added to code-review-notes.md under "AI-Assisted Review Summary".

---

## Prompt 2: Full diff code review

**Prompt:**
```text
/code-review

Review against FEAT-001, architecture.mdc, state-machine.mdc, code-style.mdc.

Verify: Zod validation in routes, Axios error path, Vitest 27/27, npm run lint clean.

Run npm test and npm run lint for Checks row.
```

**AI Response Summary:** Verdict: Ship with follow-ups. Strengths: Zod at API boundary, Vitest coverage (27 tests), Axios error interceptor, state machine separation. Minor: debounce not in original spec.

**Accepted:** Ship with follow-ups  
**Changed:** review-fixes.md; testing-strategy.mdc notes Vitest tiers  
**Rejected:** Blocking for missing auth — out of Core scope

---

## Prompt 3: Review API error handling against FEAT-001 matrix

**Prompt:**
```text
Review src/backend/routes.js and src/frontend/src/components.jsx against FEAT-001 API errors matrix.

For each endpoint row, confirm status code and client UX. List any matrix row not satisfied.
```

**AI Response Summary:** All rows satisfied. 409 includes allowedTransitions; 400 includes details array; ErrorBanner handles both.

**Accepted:** Confirmation  
**Changed:** Improved 409 message wording in ErrorBanner (from debugging session)  
**Rejected:** Client-side transition blocking without server PATCH — server must enforce

---

## Prompt 4: Implement review follow-ups

**Prompt:**
```text
Read .cursor/reviews/CODE-REVIEW-*-support-tickets-core.md Implementation log.

Implement only rows where I left Feedback:
- M1: Document debounce in review-fixes.md ✓ (already done)
- M2: Add test isolation note to testing-strategy.mdc ✓

Re-run npm test. Update Implementation log statuses.
```

**AI Response Summary:** Documentation follow-ups complete, tests still 27/27, lint clean.

**Accepted:** Doc-only fixes  
**Changed:** testing-strategy.mdc isolation section expanded  
**Rejected:** Refactoring TicketList into smaller components — not requested, no bloat issue

---

## Prompt 5: Self-review before submission

**Prompt:**
```text
Final self-review checklist against acceptance-criteria.md and FEAT-001:

Any unchecked Core item? Zod/Axios/Vitest/ESLint documented? api-contract.md matches schemas.js?

Reply with checklist only.
```

**AI Response Summary:** All Core AC ticked; no secrets; api-contract matches implementation; FEAT-001 Status Implemented.

**Accepted:** Ready for pr-description and submission form  
**Changed:** candidate-info.md reminder to fill personal details  
**Rejected:** Adding Stretch features last-minute — would dilute lifecycle artifact focus
