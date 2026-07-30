# Requirement Analysis

## Selected Project Option

Support Ticket Management System (Core)

## My Understanding (in your own words)

Internal users need a lightweight app to create support tickets, track them through a defined lifecycle, assign them to agents, and discuss them via comments. The hardest business rule is the status state machine — only certain transitions are valid, and both backend and frontend must enforce and communicate this clearly. Users are seeded (no user-management UI); the acting user is selected from a dropdown for create/comment actions.

## Functional Requirements

- Create tickets with title, description, priority, optional assignee
- List all tickets with keyword search and status filter
- View ticket detail including comments
- Update ticket fields (title, description, priority, assignee)
- Change status only through valid transitions
- Add comments to tickets
- Persist all data across restarts

## Non-Functional Requirements

- Local setup in under 5 minutes from README
- Meaningful error messages for validation and invalid transitions
- Clean separation: API, DB, frontend
- No secrets in repository

## Assumptions

- No authentication required for Core
- Single-tenant internal tool
- Acting user selected via dropdown (simulates logged-in user)
- SQLite sufficient for local persistence demo

## Clarifications (questions for a product owner)

- Should cancelled tickets be reopenable?
- Is priority change restricted by status?
- Should comments be editable/deletable?

## Edge Cases

- Invalid status transitions (e.g., Open → Closed)
- Empty title/description on create or update
- Assigning to non-existent user
- Searching with special characters
- Terminal states (Closed, Cancelled) have no outgoing transitions
