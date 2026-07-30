# Acceptance Criteria

## Core

- [x] User can create a ticket via the UI
- [x] User can view all tickets from the database
- [x] User can open a ticket detail view
- [x] User can update ticket fields and reassign
- [x] User can add comments
- [x] Status changes only through valid transitions; invalid ones rejected
- [x] Keyword search and status filter work
- [x] Data remains available after restart

## Validation

- [x] Backend rejects missing title/description on create
- [x] Backend rejects invalid priority values
- [x] Backend rejects invalid status transitions with 409 and allowed list
- [x] Backend validates user IDs for createdBy/assignedTo

## Error Handling

- [x] API returns structured validation errors (400)
- [x] API returns 404 for missing tickets
- [x] API returns 409 for invalid status transitions
- [x] Frontend shows error banners with actionable messages

## Testing

- [x] Integration tests for all valid state-machine transitions
- [x] Integration tests for all invalid transitions
- [x] Tests for create validation and search/filter

## Documentation

- [x] README with setup instructions
- [x] Database schema, seed data, setup notes
- [x] API contract documented
- [x] Full lifecycle artifacts in repository
