---
name: ticket-sdd
description: >-
  Spec-driven development for the Support Ticket Management System: read specs,
  satisfy acceptance criteria, enforce state machine, prevent spec drift. Use
  before implementing features, when the user references FEAT-001, or when
  requirements conflict with existing code.
---

# Support Tickets — Spec-Driven Development

**Based on:** Reusable spec-driven development checklist pattern used on prior projects.

## Source of truth

1. **Feature spec:** `specs/features/FEAT-XXX-*.md` — flow, acceptance criteria, API error UX
2. **HTTP contract:** `api-contract.md`
3. **Data model:** `data-model.md` — entities + state machine
4. **Checklist:** `acceptance-criteria.md`

## Workflow

```
SDD Progress:
- [ ] Read FEAT-XXX + acceptance-criteria.md
- [ ] Read api-contract.md for touched endpoints
- [ ] Confirm state machine rules in data-model.md + stateMachine.js
- [ ] If API feature: confirm API errors matrix in feature spec
- [ ] Map criteria → files/tests
- [ ] Implement (no spec drift)
- [ ] pnpm test (mandatory for state machine changes)
- [ ] Tick acceptance checkboxes
- [ ] Update api-contract.md if endpoints changed
```

## Step 1 — Find the spec

- Core: `specs/features/FEAT-001-support-tickets-core.md`
- API: `api-contract.md`
- State machine: `src/backend/stateMachine.js`

## Step 2 — Plan from spec

| Concern | Location |
|---------|----------|
| Transitions | `src/backend/stateMachine.js` |
| Validation | `src/backend/validation.js` |
| HTTP | `src/backend/routes.js` |
| Persistence | `src/backend/db.js`, `database/schema.sql` |
| UI pages | `src/frontend/src/pages/` |
| API client | `src/frontend/src/api.js` |
| Tests | `tests/stateMachine.test.js` |

## Step 3 — Implement

- No spec drift — ask before adding auth, pagination, ORM, etc.
- State machine changes require test updates in the same changeset
- Frontend status dropdown must respect `allowedTransitions` from API

## Step 4 — Verify

```bash
pnpm test
pnpm run dev   # manual smoke if UI changed
```

Tick `acceptance-criteria.md` and feature spec checkboxes.

## Commands

- `/implement FEAT-001` — implement Core from spec
- `/review-state-machine` — audit transitions vs spec
- `/code-review` — diff review with persisted report
- `/pr-description` — PR body from diff + review (updates `pr-description.md`)
