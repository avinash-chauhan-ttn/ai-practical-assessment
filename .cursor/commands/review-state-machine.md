---
description: Audit ticket status state machine against spec and tests.
---

Project: **Support Ticket Management System**

# Review state machine

Audit status transition logic for correctness and completeness. **Do not change code** unless the user asks to fix findings.

## Read first

1. `data-model.md` — canonical transition diagram
2. `specs/features/FEAT-001-support-tickets-core.md` — acceptance criteria
3. `src/backend/stateMachine.js` — implementation
4. `src/backend/routes.js` — 409 handling on PATCH
5. `tests/stateMachine.test.js` — test coverage
6. `src/frontend/src/pages/TicketDetail.jsx` — UI dropdown behavior

## Checklist

| # | Check |
|---|-------|
| 1 | All 5 valid transitions succeed (API returns 200) |
| 2 | Invalid transitions return 409 with `allowedTransitions` |
| 3 | Terminal states (Closed, Cancelled) have empty `allowedTransitions` |
| 4 | Same-status PATCH allowed (no-op) |
| 5 | Frontend limits dropdown to current + allowed |
| 6 | Every valid transition has a test |
| 7 | Every documented invalid path has a test |
| 8 | `api-contract.md` matches actual 409 body shape |

## Output

Reply with a markdown table:

| Transition | Spec | Code | Tests | UI | Status |
|------------|------|------|-------|-----|--------|
| Open → In Progress | ✓/✗ | ✓/✗ | ✓/✗ | ✓/✗ | OK / GAP |

Then list **gaps** as bullet points with file paths.

If gaps found, suggest which files to update (do not auto-fix unless asked).

Run `pnpm test` and report pass/fail count.
