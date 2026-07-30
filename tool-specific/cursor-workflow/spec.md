# Spec

See **`specs/features/FEAT-001-support-tickets-core.md`** for the full feature spec.

## Objective

Core Support Ticket Management System with enforced status state machine, comments, search/filter, integration tests, and lifecycle documentation.

## Must Have

1. Ticket CRUD with SQLite persistence
2. Comments
3. Keyword search + status filter
4. State machine enforced backend + frontend error UX
5. Integration tests (`pnpm test`)
6. SDD traceability: spec → code → tests → acceptance criteria

## API

Documented in `api-contract.md`.

## Commands

- `/implement FEAT-001`
- `/review-state-machine`
