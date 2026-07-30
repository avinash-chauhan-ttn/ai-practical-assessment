# Cursor Workflow

This folder documents the Cursor rules and SDD workflow used for this assessment.

## Origin

| Source pattern | What we kept | What we changed |
|----------------|--------------|-----------------|
| `spec-driven-workflow.mdc` | Spec before code, API errors matrix, acceptance → tests | Mapped to root `*.md` artifacts + `specs/features/FEAT-001` |
| `/implement` command | Implement-from-spec flow | Points at `FEAT-001`, uses `pnpm test` |
| `/code-review` | Diff-scoped review, persisted report | Simplified; also updates `code-review-notes.md` |
| SDD skill checklist | Step-by-step workflow | `ticket-sdd` skill for this stack |
| — | — | Added `/review-state-machine` for signature business rule |

## Files in `.cursor/`

```
.cursor/
├── rules/
│   ├── spec-driven-workflow.mdc   # alwaysApply — SDD source of truth
│   ├── state-machine.mdc          # sacred transition rules
│   ├── architecture.mdc
│   ├── code-style.mdc
│   ├── testing-strategy.mdc
│   └── code-review-rule.mdc
├── commands/
│   ├── implement.md               # /implement FEAT-001
│   ├── review-state-machine.md    # /review-state-machine
│   ├── code-review.md             # /code-review
│   └── pr-description.md          # /pr-description
└── skills/
    └── ticket-sdd/SKILL.md
```

## Spec mapping (assessment ↔ SDD)

| Assessment artifact | SDD equivalent |
|---------------------|----------------|
| `requirements-analysis.md` | Problem / user stories |
| `acceptance-criteria.md` | FEAT acceptance criteria |
| `api-contract.md` | API spec |
| `data-model.md` | Entity design + state machine |
| `specs/features/FEAT-001-support-tickets-core.md` | Feature spec (single FEAT for Core) |
| `implementation-plan.md` | Tasks / milestones |

## Commands to use

```text
/implement FEAT-001          # implement from spec
/review-state-machine        # audit transitions vs tests
/code-review                 # diff review → .cursor/reviews/
/pr-description              # generate pr-description.md
```

## Traceability

Spec → `specs/features/FEAT-001` → `src/backend/stateMachine.js` → `tests/stateMachine.test.js` → `acceptance-criteria.md` checkboxes.
