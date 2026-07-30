# UI Flow

## 1. Ticket List (`/`)

- Table of all tickets: ID, title, priority badge, status badge, assignee, updated date
- Search box: debounced keyword search (title/description)
- Status dropdown filter
- "New Ticket" button → create form

## 2. Create Ticket (`/tickets/new`)

- Form: title, description, priority, assignee (optional), created-by user
- Submit → POST /api/tickets → redirect to detail
- Validation errors shown in error banner

## 3. Ticket Detail (`/tickets/:id`)

- View/edit: title, description, priority, assignee
- Status dropdown: only current status + allowed transitions
- Invalid transition attempt → 409 error with allowed list shown
- Comments section: list existing + add new comment form
- Metadata: creator, created date

## Error States

- Network/API errors → red error banner
- Invalid transition → specific message with allowed transitions
- Validation errors → field-level messages from API details array
