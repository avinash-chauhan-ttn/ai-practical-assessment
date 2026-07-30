# Review Fixes

| Finding | Fix Applied |
|---------|-------------|
| Tests shared DB state | `beforeEach` DB reset + `closeDb()` |
| Missing `setDb` after refactor | Restored function |
| TicketList wrong imports | `../api`, `../components` |
| TicketList passed `e.message` only | Full error object to ErrorBanner |
| Stale docs (14 tests) | Synced to 29 tests across pr-description, final-ai-usage-summary, test-results |
| Generic reflection | Rewritten in first person with specific mistakes |
| No demo evidence | `docs/demo-walkthrough.md` + screenshots README |
| No ErrorBanner tests | `tests/ErrorBanner.test.jsx` (2 RTL tests) |
| No debounce on search | 300ms debounce on search input |
