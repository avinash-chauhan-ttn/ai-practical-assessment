---
description: Implement a feature spec exactly as written (spec-driven workflow).
argument-hint: FEAT-XXX (e.g. FEAT-001 or 001)
---

Project: **Support Ticket Management System** — `ai-practical-assessment`

# Implement $1

Implement $1 exactly as defined in `specs/features/$1-*.md`. Ask before adding anything not in the spec.

If `$1` is missing or not a FEAT id, stop and ask (e.g. `FEAT-001` or `001`). Normalize numeric input to `FEAT-NNN`.

## Before coding

1. Read `specs/features/$1-*.md`.
2. Read linked `acceptance-criteria.md`, `api-contract.md`, `data-model.md`.
3. Read `.cursor/skills/ticket-sdd/SKILL.md` for the SDD checklist.
4. If the feature touches status changes: read `.cursor/rules/state-machine.mdc`.
5. If API calls are involved: confirm the feature spec's **API errors matrix** is complete.
6. For UI: read **Components & hierarchy** in the feature spec.

## While implementing

- Implement **only** acceptance criteria (including API error cases).
- Enforce state machine in `stateMachine.js` + `routes.js` — never frontend-only.
- Write/update tests in `tests/` mapped to criteria.
- Follow `.cursor/rules/architecture.mdc`, `code-style.mdc`, `testing-strategy.mdc`.
- Stop on ambiguity — update spec first, then code.

## After implementing

- Tick checkboxes in `acceptance-criteria.md` and the feature spec.
- Update **Components & hierarchy** if UI files changed.
- Set feature spec `Status` to `Implemented` when complete.
- Run `pnpm test`.
- Log notable decisions in `ai-prompts/implementation.md` if prompts were used.
