# Planning Prompts

> **SDD order:** Workflow setup → requirements → feature spec → acceptance criteria → implementation plan → *then* design & code.

---

## Prompt 1: Bootstrap SDD workflow (before any code)

**Prompt:**
```text
I'm starting the Support Ticket Management assessment. I want spec-driven development from day one — same pattern I use on production projects with a spec-first workflow.

Before writing code:
1. Adapt our spec-driven-workflow into this repo (.cursor/rules, commands, skill)
2. Map assessment artifacts (requirements-analysis.md, acceptance-criteria.md, api-contract.md) to an SDD layout
3. Create specs/features/FEAT-001-support-tickets-core.md as the implementation entry point

Stack: React + Vite, Express, SQLite, **Zod** (validation), **Axios** (frontend HTTP), **Vitest** + supertest (tests), **ESLint** (lint). No auth for Core.
Do not scaffold the app yet — specs first.
```

**AI Response Summary:** Proposed `.cursor/rules/spec-driven-workflow.mdc`, `ticket-sdd` skill, `/implement` and `/review-state-machine` commands, and `FEAT-001` skeleton linking root assessment docs. Mapped the "spec before code" gate to this repo.

**Accepted:** SDD folder structure, alwaysApply spec-driven-workflow rule, FEAT-001 as single Core spec  
**Changed:** Used assessment root `*.md` files as linked sources of truth instead of duplicating into `specs/api/endpoints/`  
**Rejected:** Copying unrelated project FEAT paths or stack choices (pnpm, TanStack Query) that don't fit this repo

---

## Prompt 2: Requirement analysis from assessment brief

**Prompt:**
```text
Read the assessment brief for Support Ticket Management Core. Following our SDD workflow, draft requirements-analysis.md:

- My understanding in my own words
- Functional / non-functional requirements
- Assumptions and edge cases (especially invalid status transitions)
- Questions I'd ask a product owner

Do not implement. Output goes into requirements-analysis.md and will feed FEAT-001.
```

**AI Response Summary:** Broke down entities (User seeded, Ticket, Comment), Core features, state machine as the hardest judgment piece, SQLite for local persistence, no auth for Core.

**Accepted:** Edge cases for invalid transitions, assumptions about acting-user dropdown  
**Changed:** Added explicit note that state machine must be backend-enforced (not UI-only)  
**Rejected:** Scope creep into Stretch (auth, pagination) in requirements doc

---

## Prompt 3: Draft FEAT-001 feature spec

**Prompt:**
```text
Draft specs/features/FEAT-001-support-tickets-core.md using our SDD template:

- Problem, user stories, acceptance criteria (link acceptance-criteria.md)
- Status state machine diagram (canonical — this is the signature rule)
- API errors matrix for every endpoint the Core touches (required per our workflow)
- Components & hierarchy for frontend (file-creation allowlist)
- Backend module map
- Out of scope for Core

Status: Draft. I will review before /implement.
```

**AI Response Summary:** Full FEAT-001 with API errors table (400 validation, 404 not found, 409 invalid transition with allowedTransitions), component tree for three pages, test requirement pointing at state machine integration tests.

**Accepted:** API errors matrix structure, cross-links to api-contract.md and data-model.md  
**Changed:** Added "terminal states" note for Closed/Cancelled  
**Rejected:** AI suggestion to mark Status: Approved before I reviewed — kept Draft until checklist complete

---

## Prompt 4: Acceptance criteria checklist

**Prompt:**
```text
From FEAT-001 and the assessment Core acceptance criteria, create acceptance-criteria.md as a tickable checklist grouped by: Core, Validation, Error Handling, Testing, Documentation.

Map each item to a future test or manual check. This is what /implement FEAT-001 will satisfy.
```

**AI Response Summary:** Checkbox list aligned with assessment rubric; called out state-machine integration tests as mandatory tier.

**Accepted:** Grouping and mandatory test tier  
**Changed:** Added explicit "backend rejects invalid transitions with 409" under Validation  
**Rejected:** Merging Testing into Core section — kept separate for traceability

---

## Prompt 5: Implementation plan (SDD milestones)

**Prompt:**
```text
Write implementation-plan.md with SDD milestones — not a code-first task list:

M1: Specs complete (FEAT-001, api-contract, data-model, ui-flow)
M2: Backend from spec (stateMachine → routes → tests for transitions)
M3: Frontend from Components & hierarchy
M4: Search/filter + error UX per API errors matrix
M5: Lifecycle artifacts + prompt history

Include AI usage plan: spec-first, /implement FEAT-001, Zod schemas from api-contract, Vitest before status UI, ESLint in CI habit.
```

**AI Response Summary:** Milestone table, risks (AI wrong transitions, test isolation), mitigation (pure stateMachine module, integration tests before UI status dropdown).

**Accepted:** Milestone order — tests before frontend status UI  
**Changed:** Added "port reusable SDD rules" as M0  
**Rejected:** Parallel frontend+backend without api-contract signed off

---

## Prompt 6: Set FEAT-001 status to ready for implement

**Prompt:**
```text
Review FEAT-001, acceptance-criteria.md, and requirements-analysis.md for gaps before I run /implement FEAT-001.

Checklist:
- State machine complete in spec?
- API errors matrix complete for POST/PATCH/GET?
- Components & hierarchy defined?
- Any ambiguous acceptance criteria?

List gaps only. If none, I'll set Status to Approved and implement.
```

**AI Response Summary:** No blockers; suggested clarifying same-status PATCH as allowed no-op in data-model.md.

**Accepted:** Same-status no-op rule documented  
**Changed:** Updated data-model.md and state-machine.mdc before implementation  
**Rejected:** Starting implementation with Draft spec — waited until Approved

---

## Prompt 7: Tooling decisions (Zod, Vitest, Axios, ESLint)

**Prompt:**
```text
Before /implement, lock tooling in implementation-plan.md:

- Zod — src/backend/schemas.js (DTO source of truth from api-contract.md)
- Vitest + supertest — integration, unit, and schema tests
- Axios — src/frontend/src/api.js (HTTP client + error interceptor)
- ESLint — eslint.config.mjs for backend, frontend, tests

Document in FEAT-001 backend module map. No express-validator.
```

**AI Response Summary:** Tooling table in plan; schemas.js as validation layer; Vitest as single test runner.

**Accepted:** Zod + Vitest + Axios + ESLint as project standard  
**Changed:** test-strategy.md includes unit + schema tiers (not deferred to Stretch)  
**Rejected:** Joi/yup — one validation library (Zod)
