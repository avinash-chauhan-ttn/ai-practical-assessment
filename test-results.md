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
Tests       33 passed (33)

tests/stateMachine.test.js      — 17 integration (supertest)
tests/stateMachine.unit.test.js —  7 unit
tests/schemas.test.js           —  7 Zod validation
tests/ErrorBanner.test.jsx      —  2 component (RTL)
```

Lint: 0 errors, 0 warnings

## Notes

- All mandatory state-machine integration tests pass
- Isolated SQLite per test via `beforeEach` + `closeDb()`
- Vitest runner with supertest (API) and Testing Library (ErrorBanner)
- Zod schema tests validate api-contract alignment
