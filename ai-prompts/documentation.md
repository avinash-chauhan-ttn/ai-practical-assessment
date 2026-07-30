# Documentation Prompts

> **SDD order:** Lifecycle docs parallel specs (planning/design) and finalize after review (M5).

---

## Prompt 1: Assessment artifact templates (with SDD mapping)

**Prompt:**
```text
Create assessment lifecycle docs mapped to our SDD workflow:

| Assessment file | SDD role |
|-----------------|----------|
| requirements-analysis.md | Problem / user stories input to FEAT-001 |
| acceptance-criteria.md | FEAT acceptance checklist |
| api-contract.md | HTTP spec (like specs/api/) |
| implementation-plan.md | SDD milestones |
| tool-workflow.md | How Cursor + SDD used across lifecycle |

Do not duplicate FEAT-001 content — cross-link. Fill with this project's actual decisions, not placeholders.
```

**AI Response Summary:** Root markdown files with cross-links to specs/features/FEAT-001 and .cursor/ workflow.

**Accepted:** Structure and SDD mapping table in tool-workflow.md  
**Changed:** tool-specific/cursor-workflow/ documents the SDD workflow setup for this project  
**Rejected:** Single mega-doc — assessment requires separate files

---

## Prompt 2: tool-workflow.md (AI lifecycle narrative)

**Prompt:**
```text
Write tool-workflow.md explaining how I used Cursor with spec-driven development:

- Primary tool: Cursor
- Context: FEAT-001, .cursor/rules, ticket-sdd skill, /implement, /review-state-machine
- Per lifecycle phase: requirements, planning, design, code gen, validation, testing, debugging, review
- What I avoid sharing with AI (secrets, real PII)
- How I'd reuse this on a real project (port SDD rules, adapt domain)

Honest tone — SDD from day one, not bolted on at the end.
```

**AI Response Summary:** Phase-by-phase narrative with SDD gates (no code before spec, tests before status UI).

**Accepted:** Full tool-workflow.md  
**Changed:** Added "adapt from existing project, don't copy verbatim" under reuse section  
**Rejected:** Claiming I used a different AI tool

---

## Prompt 3: Cursor workflow folder for assessment submission

**Prompt:**
```text
Populate tool-specific/cursor-workflow/ per assessment Cursor expectations:

- project-context.md (stack, FEAT-001, SDD commands)
- spec.md (pointer to FEAT-001)
- tasks.md (completed + polish items)
- acceptance-criteria.md (tick list)
- cursor-rules-or-instructions.md (SDD workflow map for this repo)

This is what reviewers see for tool-specific expectations.
```

**AI Response Summary:** Five files with command table and traceability chain spec → code → tests.

**Accepted:** All cursor-workflow files  
**Changed:** tasks.md includes "run /code-review" and "personalize reflection" as polish  
**Rejected:** Committing .cursor/reviews/ — gitignored as local review artifacts only

---

## Prompt 4: reflection.md and final-ai-usage-summary.md

**Prompt:**
```text
Write reflection.md and final-ai-usage-summary.md:

- What I built
- How AI helped across SDD lifecycle (spec-first, not code-first)
- What AI got wrong (test isolation, setDb typo)
### How I validated (pnpm test, /review-state-machine, manual 409 UX, pnpm run lint)
- Reusable workflow: SDD + Zod + Vitest + Axios + ESLint

Write in first person ready for me to personalize tone slightly before submission.
```

**AI Response Summary:** Honest reflection with SDD as central thread; final summary with artifact evidence table.

**Accepted:** Both files  
**Changed:** I'll personalize candidate name/dates in candidate-info.md myself  
**Rejected:** Inflated claims about Stretch features

---

## Prompt 5: PR description from review artifact

**Prompt:**
```text
/pr-description

Generate pr-description.md from git diff + latest CODE-REVIEW in .cursor/reviews/.

Include: Testing (Vitest 29/29 — integration, Zod schema, unit, ErrorBanner component), lint (ESLint), stack (Zod, Axios).
```

**AI Response Summary:** Full pr-description.md aligned with review verdict and FEAT-001 scope.

**Accepted:** pr-description.md for assessment  
**Changed:** Mentioned SDD adaptation in AI Usage Summary section  
**Rejected:** Fabricating review file — must run /code-review first (gate enforced)

---

## Prompt 6: database setup notes

**Prompt:**
```text
Write database/setup-notes.md: why SQLite, how to run db:setup, schema overview, link to data-model.md.

Keep in sync with FEAT-001 — no ORM, raw SQL for transparency.
```

**AI Response Summary:** Setup notes with file table and env var reference.

**Accepted:** setup-notes.md  
**Changed:** None  
**Rejected:** Docker compose — Stretch only
