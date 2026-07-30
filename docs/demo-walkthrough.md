# Demo Walkthrough

Use this script for manual testing before submission. Capture screenshots listed in [screenshots/README.md](screenshots/README.md).

## Prerequisites

```bash
pnpm install

cp .env.example .env
pnpm run db:setup
pnpm run dev
```

Open http://localhost:5173

---

## 1. Ticket list (screenshot: `01-ticket-list.png`)

- Confirm seeded tickets appear (#1–#3)
- Table shows priority badges, status badges, assignee names
- **Search:** type `login` → only "Cannot login to portal" remains
- **Filter:** status `In Progress` → only ticket #2
- Clear filters → full list returns

---

## 2. Create ticket (screenshot: `02-create-ticket.png`)

- Click **+ New Ticket**
- Fill: title, description, priority `high`, assignee Bob Agent, created by Carol User
- Submit → redirects to new ticket detail
- Go back to list → new ticket visible

**Validation:** submit empty title → red banner with field error

---

## 3. Ticket detail (screenshot: `03-ticket-detail.png`)

- Open ticket #1
- Confirm comments section shows seeded comment
- Add comment: "Follow-up from support" as Bob Agent
- Comment appears in list

---

## 4. Invalid status transition (screenshot: `04-invalid-transition.png`)

- On ticket #1 (status **Open**)
- In status dropdown, if you can select **Closed** via devtools or API, try PATCH — UI should show:

  > Cannot change status from "Open" to "Closed". Allowed: In Progress, Cancelled

- Easier path: use ticket #3 (Resolved), try **In Progress** → 409 banner with allowed list

---

## 5. Valid status transition

- Ticket #1: Open → **In Progress** → Save → badge updates
- In Progress → **Resolved** → Save
- Resolved → **Closed** → Save
- Refresh page → status persists (SQLite)

---

## 6. API health (optional, curl)

```bash
curl http://localhost:3001/api/health
curl http://localhost:3001/api/tickets?search=login
```

---

## 7. Tests & lint

```bash
pnpm test        # expect 33/33 pass
pnpm run lint    # expect 0 errors
```

---

## Screenshot checklist

| # | Filename | Captured |
|---|----------|----------|
| 1 | `01-ticket-list.png` | ☑ |
| 2 | `02-create-ticket.png` | ☑ |
| 3 | `03-ticket-detail.png` | ☑ |
| 4 | `04-invalid-transition.png` | ☑ |
| 5 | `05-search-filter.png` | ☑ |

Save PNGs to `docs/screenshots/` and reference in submission form if asked.
