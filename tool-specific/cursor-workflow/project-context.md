# Project Context

## Project

Support Ticket Management System — AI Capability Exercise (Core)

## Stack

- **Frontend:** React 19 + Vite (ESM), React Router
- **Backend:** Node.js 22 + Express (CommonJS)
- **Database:** SQLite via `node:sqlite`
- **Tests:** Vitest + supertest (integration), Testing Library (component)

## SDD workflow

- Feature spec: `specs/features/FEAT-001-support-tickets-core.md`
- Cursor rules: `.cursor/rules/` (spec-driven-workflow, state-machine, architecture, …)
- Skill: `.cursor/skills/ticket-sdd/SKILL.md`
- Commands: `/implement`, `/review-state-machine`, `/code-review`, `/pr-description`

## Key Business Rules

### Status State Machine (CRITICAL)

```
Open         → In Progress, Cancelled
In Progress  → Resolved, Cancelled
Resolved     → Closed
Closed       → (terminal)
Cancelled    → (terminal)
```

Invalid transitions → HTTP 409 with `allowedTransitions`.

## Assessment artifacts (root)

`requirements-analysis.md`, `acceptance-criteria.md`, `api-contract.md`, `data-model.md`, `tool-workflow.md`, `ai-prompts/`, `reflection.md`

## Conventions

- API base: `/api` — backend port 3001, frontend 5173
- `pnpm test` before claiming done on state machine changes
- No auth for Core unless Stretch
