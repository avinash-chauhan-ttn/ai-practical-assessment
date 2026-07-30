# Review Fixes

| Finding | Fix Applied |
|---------|-------------|
| Tests shared DB state | `beforeEach` DB reset + `closeDb()` |
| Missing `setDb` after refactor | Restored function |
| Generic frontend error messages | Parse 409 body for transition details |
| No debounce on search | 300ms debounce on search input |
