# Code Review

## Overview

Conduct a code review as a Senior Engineer for the **Support Ticket Management System** (`ai-practical-assessment`).

**Stack:** Express + SQLite (CommonJS), React + Vite (ESM), `node:test` + supertest.

**Conventions:** `.cursor/rules/architecture.mdc`, `code-style.mdc`, `state-machine.mdc`, `code-review-rule.mdc`.

## Review criteria

### 1. Correctness
- State machine enforced server-side
- Validation on create/update/comment
- Edge cases: not found, invalid user ids, empty fields

### 2. Architecture
- Layering per `architecture.mdc`
- No SQL in routes, no transitions inline in routes

### 3. Security
- No secrets committed
- Parameterized SQL only

### 4. Testing
- `pnpm test` passes
- New transitions have integration tests

### 5. Documentation
- `api-contract.md` aligned with code
- Acceptance criteria ticked when implemented

### 6. React (if UI in diff)
- Error banner handles 409 transitions
- No unnecessary component files

## Scope rules

- Review **changed code only** — see `.cursor/rules/code-review-rule.mdc`
- State machine regressions are always in scope if `stateMachine.js` or `routes.js` changed

## Steps

1. Get diff (`git diff @{upstream}...HEAD` or working tree).
2. Run `pnpm test` when feasible.
3. Write review to `.cursor/reviews/CODE-REVIEW-YYYY-MM-DD-<slug>.md`.
4. Add short summary to `code-review-notes.md` at repo root.
5. Reply in chat: verdict + link to review file.

## Review file template

```markdown
# Code Review — <title>

| Field | Value |
|-------|-------|
| **Date** | YYYY-MM-DD |
| **Reviewer** | Cursor (code-review) |
| **Scope** | … |
| **Checks** | `pnpm test` pass/fail |
| **Verdict** | Ship / Ship with follow-ups / Do not ship |

## Summary
…

## React architecture
N/A or bloat/state/reuse bullets

## Issues
### Critical / Major / Minor tables with Feedback column

## Suggested test cases
| # | Test | Scenario | Expected | Feedback |

## Implementation log
| # | Status | Notes |
```

## Rules

- Do not modify code unless user asks after review.
- Cite `file:line` for findings.
- State machine bugs = Critical.
