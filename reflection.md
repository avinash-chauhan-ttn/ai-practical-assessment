# Reflection

## What I Built

A Support Ticket Management System with ticket lifecycle enforcement, comments, search/filter, and full lifecycle documentation demonstrating AI-assisted development.

## How I Used AI (across the lifecycle)

I used **spec-driven development from the first session** — not code-first with docs added later.

| Phase | What I did with AI |
|-------|-------------------|
| Bootstrap | Ported SDD rules/commands from a prior spec-driven workflow |
| Planning | Requirements → FEAT-001 → acceptance criteria (no code yet) |
| Design | api-contract, data-model, test-strategy before routes |
| Implement | `/implement FEAT-001` — backend, then tests, then frontend |
| Test | AC-mapped integration tests; `/review-state-machine` |
| Debug | Test isolation, 409 UX — logged in debugging-notes.md |
| Review | `/code-review` → `/pr-description` |
| Document | Lifecycle artifacts aligned to SDD traceability |

See `ai-prompts/README.md` for full prompt history in chronological order.

## What AI Helped With Most

- Rapid scaffolding of project structure and boilerplate
- Generating comprehensive documentation templates
- Writing integration test cases for state machine transitions

## What AI Got Wrong

- Initially suggested tests could share a single DB without reset — caused flaky failures
- Almost removed `setDb` during a refactor without noticing

## How I Validated AI Output

- Ran integration tests after every backend change
- Cross-checked state machine rules against spec diagram
- Manual UI testing for error states

## What I Would Improve Next

- Add frontend component tests
- Implement Stretch features (auth, pagination)
- Create reusable Cursor rules for this project type

## Reusable Workflow (prompts, rules, specs, templates)

Ported a spec-driven workflow from **prior production experience**:

- `.cursor/rules/spec-driven-workflow.mdc` — spec-before-code (simplified for Express/React/SQLite)
- `.cursor/commands/implement.md`, `/review-state-machine`, `/code-review`, `/pr-description`
- `specs/features/FEAT-001-support-tickets-core.md` — single feature spec with API errors matrix
- Traceability: spec → `stateMachine.js` → `tests/stateMachine.test.js` → `acceptance-criteria.md`

See `tool-specific/cursor-workflow/cursor-rules-or-instructions.md` for the adaptation map.
