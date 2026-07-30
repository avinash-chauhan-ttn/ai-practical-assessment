# Test Results

## Run Date: 2026-07-30

## Command

```bash
pnpm test
pnpm run lint
```

## Results

```
Test Files  4 passed (4)
Tests       29 passed (29)

tests/stateMachine.test.js      — 14 integration (supertest)
tests/stateMachine.unit.test.js —  7 unit
tests/schemas.test.js           —  6 Zod validation
tests/ErrorBanner.test.jsx      —  2 component (RTL)
```

Lint: 0 errors, 1 warning (react-refresh on components.jsx)

## Notes

- All mandatory state-machine integration tests pass
- Isolated SQLite per test via `beforeEach` + `closeDb()`
- Vitest runner with supertest (API) and Testing Library (ErrorBanner)
- Zod schema tests validate api-contract alignment
