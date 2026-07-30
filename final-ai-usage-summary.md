# Final AI Usage Summary

## Tool

Cursor — **spec-driven development from project start** (workflow ported from prior SDD practice, adapted for this assessment).

## SDD timeline

```
Day 1: SDD bootstrap → requirements → FEAT-001 → acceptance criteria → design docs
Day 2: /implement backend → integration tests (M2 gate)
Day 3: /implement frontend → error UX → debugging
Day 4: /review-state-machine → /code-review → lifecycle docs → pr-description
```

Prompt evidence: `ai-prompts/README.md` (chronological index)

## Lifecycle Coverage

| Activity | SDD artifact | Prompt history |
|----------|--------------|----------------|
| SDD bootstrap | `.cursor/`, `specs/features/FEAT-001` | `ai-prompts/planning.md` P1 |
| Requirement analysis | `requirements-analysis.md` | `planning.md` P2 |
| Feature spec | `FEAT-001-support-tickets-core.md` | `planning.md` P3–P6 |
| Design | `api-contract.md`, `data-model.md`, `test-strategy.md` | `ai-prompts/design.md` |
| Implementation | `src/backend/`, `src/frontend/` | `ai-prompts/implementation.md` |
| Testing | `tests/stateMachine.test.js` | `ai-prompts/testing.md` |
| Debugging | `debugging-notes.md` | `ai-prompts/debugging.md` |
| Code review | `code-review-notes.md` | `ai-prompts/code-review.md` |
| Documentation | `tool-workflow.md`, `reflection.md`, etc. | `ai-prompts/documentation.md` |

## Key Decisions I Owned

- **SDD first** — no app code until FEAT-001 Approved
- SQLite for zero-config local setup
- Pure `stateMachine.js` + integration tests before status dropdown UI
- Ported reusable SDD rules; stripped stack-specific references from the source workflow
- `beforeEach` DB reset after diagnosing flaky tests

## What AI Got Wrong (corrected)

- Suggested shared test DB without reset → fixed with `closeDb()` + `beforeEach`
- Accidentally removed `setDb` during refactor → restored
- Generic ErrorBanner for 409 → updated to show `allowedTransitions`

## Responsible AI Practices

- No secrets in repo
- Every transition validated against `data-model.md` / FEAT-001
- Rejected Redux, JWT, Prisma as out of Core scope
- Documented accepted/changed/rejected in each prompt entry

## Traceability chain (reviewer shortcut)

```
requirements-analysis.md
  → specs/features/FEAT-001-support-tickets-core.md
    → api-contract.md + data-model.md
      → src/backend/stateMachine.js + routes.js
        → tests/stateMachine.test.js (14 pass)
          → acceptance-criteria.md ✓
```
