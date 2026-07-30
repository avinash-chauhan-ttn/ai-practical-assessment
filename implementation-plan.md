# Implementation Plan

## Overview

Build a monorepo with Express API + SQLite backend and React/Vite frontend. Implement state machine as a pure module tested via integration tests. Deliver lifecycle artifacts alongside code.

## Task Breakdown

1. Database schema, seed data, setup script
2. Backend: state machine, validation, DB layer, REST routes
3. Integration tests for state machine (mandatory tier)
4. Frontend: ticket list, create, detail with edit/comment
5. Search/filter UI wired to API
6. Documentation and prompt history

## Milestones

| Milestone | Deliverable |
|-----------|-------------|
| M1 | DB + API skeleton + health endpoint |
| M2 | Ticket CRUD + state machine + tests passing |
| M3 | Frontend connected, search/filter working |
| M4 | All lifecycle artifacts complete |

## AI Usage Plan

- Use AI for initial scaffolding and boilerplate
- Manually review state machine logic and test cases
- Use AI for documentation templates, then customize with actual decisions
- Validate all AI-generated API contracts against implementation

## Risks

| Risk | Mitigation |
|------|------------|
| AI suggests wrong state transitions | Cross-check against spec; write tests first |
| Over-scoping Stretch features | Focus on Core + artifacts |
| SQLite path issues in tests | Use isolated test DB with env override |

## Mitigation

Keep state machine in a small pure module. Write integration tests before frontend status UI. Review AI output against acceptance criteria checklist.
