# Test Results

## Run Date: 2026-07-30

## Command

```bash
npm test
```

## Results

```
Test Files  3 passed (3)
Tests       27 passed (27)

tests/stateMachine.test.js      — 14 integration (supertest + Vitest)
tests/schemas.test.js           —  6 Zod validation
tests/stateMachine.unit.test.js —  7 state machine unit
```

## Notes

- All mandatory state-machine integration tests pass
- Tests use isolated SQLite database (`database/test-tickets.db`) reset before each test
- **Vitest** runner with **supertest** for HTTP assertions
- **Zod** schema tests validate API input parsing

## Lint

```bash
npm run lint   # ESLint — backend, frontend, tests
```
