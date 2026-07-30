---
description: Generate PR description from git diff and latest code review. Updates pr-description.md.
argument-hint: '[review-slug-or-base-branch] (optional)'
---

Project: **Support Ticket Management System** — `ai-practical-assessment`

# PR description

Generate a paste-ready PR title and description. Also write the result to `pr-description.md` at repo root (assessment artifact).

## Gate

1. Check for `.cursor/reviews/CODE-REVIEW-*.md`.
2. If none exists, reply:
   ```text
   ERROR: No code review report found. Run `/code-review` first.
   ```
3. Use the most recent review file (or match `$1` slug if provided).
4. Review must include **Scope**, **Checks** (with `pnpm test` result), and **Verdict**.

## Gather context

```bash
git status --short
git branch --show-current
git diff --stat <base>...HEAD
git log --oneline <base>...HEAD | head -10
```

## Output format

```markdown
# <PR title>

## Summary
<2-3 sentences>

## Features Implemented
- …

## Technical Changes
- …

## Database Changes
- …

## Testing Done
- pnpm test: pass/fail
- Manual: …

## AI Usage Summary
- …

## Known Limitations
- …

## Code review report
Verdict: …
Critical: …
Open follow-ups: …
```

## Save

1. Write full content to `pr-description.md` (overwrite).
2. Optionally save copy to `.cursor/reviews/PR-DESCRIPTION-<branch-slug>.md`.

## PR title rules

`feat(scope): outcome 1, outcome 2` — concrete outcomes, max ~120 chars.

**Good:** `feat(tickets): state machine 409 errors, integration tests, search filter UI`  
**Bad:** `fix: various updates`
