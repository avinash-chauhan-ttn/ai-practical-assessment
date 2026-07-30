# Test Strategy

## Test Scope

Core mandatory tier: integration tests proving the status state machine and basic API behavior.

## Unit Tests

Not implemented for Core (Stretch tier). State machine logic is covered indirectly via integration tests.

## Component Tests

Not implemented for Core. Frontend validated manually and via API integration tests.

## API / Integration Tests

File: `tests/stateMachine.test.js`

| Test | Purpose |
|------|---------|
| Open → In Progress | Valid transition |
| In Progress → Resolved | Valid transition |
| Resolved → Closed | Valid transition |
| Open → Cancelled | Valid transition |
| In Progress → Cancelled | Valid transition |
| Open → Resolved | Invalid — 409 |
| Open → Closed | Invalid — 409 |
| Resolved → In Progress | Invalid — 409 |
| Closed → Open | Invalid — 409 |
| Cancelled → In Progress | Invalid — 409 |
| Create ticket | Happy path |
| Create without title | Validation 400 |
| Keyword search | Filter works |
| Status filter | Filter works |

Each test resets the database to ensure isolation.

## Edge Case Tests

Invalid transitions and validation failures covered in integration suite.

## Tests Not Covered (and why)

- Frontend component tests — out of Core scope; manual verification
- Unit tests for stateMachine module — covered by integration tests; would add in Stretch
- Auth/authorization — not in Core
