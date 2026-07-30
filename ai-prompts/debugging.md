# Debugging Prompts

> **SDD order:** Debug during M2 (Vitest) and M4 (Axios error UX). Log in debugging-notes.md.

---

## Prompt 1: Integration tests — shared database state

**Context:** Running `pnpm test` (Vitest) after first integration suite (M2, before frontend).

**Prompt (pasted test output):**
```text
pnpm test failing:

✖ Open -> Cancelled succeeds — 409 !== 200
✖ Open -> Resolved is rejected — currentStatus: 'Closed' not 'Open'

tests sharing same sqlite file? ticket 1 gets mutated by earlier tests in the suite
```

**AI Response Summary:** beforeEach: closeDb(), delete test DB, re-seed, clear require.cache.

**Accepted:** beforeEach DB reset  
**Changed:** closeDb() in db.js  
**Rejected:** Different ticket IDs only — full reset is cleaner

**Validated:** pnpm test → 14/14 integration pass at the time. debugging-notes.md Issue 1.

---

## Prompt 2: setDb removed during closeDb refactor

**Context:** After Prompt 1 fix.

**Prompt:**
```text
Vitest: ReferenceError: setDb is not defined at db.js

Restore setDb without breaking test isolation.
```

**AI Response Summary:** Accidentally deleted setDb body during edit.

**Accepted:** Restore setDb  
**Validated:** Tests pass. debugging-notes.md Issue 2.

---

## Prompt 3: Vitest ESM test file + CommonJS app

**Context:** Migrating from node:test to Vitest.

**Prompt:**
```text
Convert tests/stateMachine.test.js to Vitest ESM imports but app is CommonJS.

Use createRequire(import.meta.url) to load server.js. assert.equal → expect().toBe().
Add vitest.config.js at repo root.
```

**AI Response Summary:** ESM test file with createRequire; vitest.config.js with fileParallelism: false.

**Accepted:** Vitest as unified runner  
**Changed:** package.json test script: "vitest run"  
**Rejected:** Keeping node:test alongside Vitest — one runner

---

## Prompt 4: Axios 409 not reaching ErrorBanner

**Context:** M4 — manual UI test after switching fetch → Axios.

**Prompt:**
```text
Axios PATCH 409 returns allowedTransitions but ErrorBanner shows generic message.

Interceptor must set error.body = response.data. ErrorBanner checks error.body.error === 'Invalid status transition'.

Fix api.js interceptor — no backend change.
```

**AI Response Summary:** Axios interceptor attaches status, details, body to thrown Error (same shape as old fetch wrapper).

**Accepted:** Parity with previous fetch error shape  
**Changed:** TicketDetail loadTicket() after failed save  
**Validated:** Manual Open → Closed shows allowed list.

---

## Prompt 5: ESLint exhaustive-deps on TicketDetail

**Context:** pnpm run lint after Axios migration.

**Prompt:**
```text
ESLint: TicketDetail useEffect missing dependency 'loadTicket'.

Fix with useCallback([id]) — don't disable react-hooks/exhaustive-deps.
```

**AI Response Summary:** useCallback for loadTicket, useEffect depends on [loadTicket].

**Accepted:** Proper hook fix  
**Validated:** pnpm run lint — 0 errors

---

## Prompt 6: Search debounce (Axios request volume)

**Context:** M4 polish.

**Prompt:**
```text
Axios GET /api/tickets fires on every keystroke in TicketList. Add 300ms debounce.
```

**AI Response Summary:** useEffect + setTimeout on search state.

**Accepted:** Debounce  
**Validated:** Fewer network requests in devtools.
