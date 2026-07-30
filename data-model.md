# Data Model

## Entity: User (seeded only)

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| name | TEXT | Required |
| email | TEXT | Unique |
| role | TEXT | admin, agent, user |

## Entity: Ticket

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| title | TEXT | Required, max 200 |
| description | TEXT | Required |
| priority | TEXT | low, medium, high, critical |
| status | TEXT | Default: Open |
| assigned_to | INTEGER FK → users | Nullable |
| created_by | INTEGER FK → users | Required |
| created_at | TEXT | ISO datetime |
| updated_at | TEXT | ISO datetime |

## Entity: Comment

| Field | Type | Notes |
|-------|------|-------|
| id | INTEGER PK | Auto-increment |
| ticket_id | INTEGER FK → tickets | CASCADE delete |
| message | TEXT | Required |
| created_by | INTEGER FK → users | Required |
| created_at | TEXT | ISO datetime |

## Status State Machine

```
Open         → In Progress, Cancelled
In Progress  → Resolved, Cancelled
Resolved     → Closed
Closed       → (terminal)
Cancelled    → (terminal)
```

Invalid transitions return HTTP 409 from the API.
