# Debugging Notes

## Issue 1: Integration tests failing due to shared database state

### Problem
Early tests modified ticket #1 status (Open → In Progress → Resolved → Closed). Later tests expecting ticket #1 to still be Open failed with wrong status or unexpected 409/200 responses.

### How I Investigated
Ran `pnpm test` and observed failures where `currentStatus` was `Closed` instead of `Open`. Traced test execution order — valid transition tests ran before invalid transition tests on the same ticket ID.

### How AI Helped
AI suggested using `beforeEach` to reset the test database between tests and adding a `closeDb()` function to release the SQLite connection before deleting the file.

### What I Validated
Re-ran full test suite — all 29 tests pass with isolated state per test.

### Final Fix
- Added `closeDb()` to `src/backend/db.js`
- Added `beforeEach` hook that closes DB, deletes test file, re-runs schema+seed, and clears require cache

## Issue 2: `setDb` accidentally removed during refactor

### Problem
After adding `closeDb`, tests crashed with `ReferenceError: setDb is not defined`.

### How I Investigated
Read `db.js` exports — `setDb` was exported but function definition was removed during edit.

### Final Fix
Restored `setDb` function definition.

## Issue 3: 409 error banner flashes and disappears on save failure

### Problem
After an invalid status transition, the red error banner appeared briefly then vanished. Users could not read the allowed transitions message.

### How I Investigated
Playwright screenshot script timed out waiting for `.error-banner`. Debug showed HTML contained the banner class but the locator count was 0 after `loadTicket()` ran.

### Root Cause
`handleSave` catch block called `setError(err)` then `await loadTicket()`, but `loadTicket()` starts with `setError(null)`.

### Final Fix
Reordered to `await loadTicket()` then `setError(err)` in `TicketDetail.jsx`.
