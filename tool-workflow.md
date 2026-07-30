# AI Workflow

## Primary AI Tool Used

Cursor — with **spec-driven development (SDD) from day one**, using a reusable workflow adapted for this assessment.

## SDD approach (summary)

**Spec before code.** No implementation until `FEAT-001` was drafted, reviewed, and marked Approved.

| Phase | SDD gate | Artifacts |
|-------|----------|-----------|
| 1. Bootstrap | Port SDD rules/commands | `.cursor/`, `specs/features/FEAT-001` |
| 2. Requirements | Problem → FEAT-001 input | `requirements-analysis.md` |
| 3. Design | Contract + model before routes | `api-contract.md`, `data-model.md`, `test-strategy.md` |
| 4. Implement | `/implement FEAT-001` only | `src/backend/` → tests → `src/frontend/` |
| 5. Verify | `/review-state-machine`, `pnpm test` | `test-results.md` |
| 6. Review | `/code-review` → `/pr-description` | `.cursor/reviews/`, `pr-description.md` |

Full prompt history with chronological order: **`ai-prompts/README.md`**

## How I Provide Project Context

- Assessment brief + **SDD workflow setup first** (before scaffolding app code)
- `specs/features/FEAT-001-support-tickets-core.md` as implementation entry point
- `.cursor/rules/spec-driven-workflow.mdc` (alwaysApply) + `ticket-sdd` skill
- Cross-linked root docs: `acceptance-criteria.md`, `api-contract.md`, `data-model.md`
- Commands: `/implement FEAT-001`, `/review-state-machine`, `/code-review`, `/pr-description`

## Requirement Analysis

AI drafted `requirements-analysis.md` from the assessment brief. I reviewed edge cases (invalid transitions) and fed them into FEAT-001 before any code.

## Planning and Design

AI helped produce FEAT-001 (with API errors matrix), `api-contract.md`, `data-model.md`, `ui-flow.md`, and `test-strategy.md`. State machine rules were frozen in spec before `stateMachine.js` was written.

## Code Generation

Only after FEAT-001 Approved:

1. Backend per spec (`/implement FEAT-001` — backend)
2. Integration tests per `test-strategy.md` (before status UI)
3. Frontend per Components & hierarchy section

I manually verified transition logic against `data-model.md`.

## How I Validate AI-Generated Code

- Cross-check against `api-contract.md` and FEAT-001 API errors matrix
- `pnpm test` (33 tests: 17 integration, 7 unit, 7 schema, 2 component)
- `/review-state-machine` audit
- Manual 409 UX test in browser

## Testing

Tests derived from `acceptance-criteria.md` — one integration test per valid/invalid transition. AI suggested `beforeEach` DB reset when shared state caused failures; I validated 33/33 pass.

## Debugging

Logged in `debugging-notes.md`: test isolation, `setDb` refactor typo, 409 ErrorBanner parsing. Each fix validated with `pnpm test` or manual UI check.

## Code Review

`/code-review` produced `.cursor/reviews/CODE-REVIEW-*-support-tickets-core.md`; summary in `code-review-notes.md`. Rejected Stretch blockers (auth) as out of FEAT-001 scope.

## Information I Avoid Sharing

- Real credentials or API keys
- Internal company URLs or proprietary data
- PII beyond placeholder seed data

## Reusing This Workflow in a Real Project

1. Bootstrap SDD rules from a proven prior workflow (adapt domain + stack)
2. `FEAT-XXX` spec with API errors matrix before `/implement`
3. `api-contract.md` as HTTP source of truth
4. Tests for critical rules before dependent UI
5. `/review-state-machine` (or domain equivalent) + `/code-review` before PR
6. Prompt history in `ai-prompts/` as you go — shows iteration, not retrospective filler
