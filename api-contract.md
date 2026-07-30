# API Contract

Base URL: `http://localhost:3001/api`

## GET /health

**Purpose:** Health check

### Response
```json
{ "status": "ok" }
```

---

## GET /users

**Purpose:** List seeded users for assignee/creator dropdowns

### Response
```json
[
  { "id": 1, "name": "Alice Admin", "email": "alice@example.com", "role": "admin" }
]
```

---

## GET /tickets

**Purpose:** List tickets with optional search and status filter

### Query Parameters
| Param | Type | Description |
|-------|------|-------------|
| search | string | Keyword search in title/description |
| status | string | Filter by exact status |

### Response
```json
[
  {
    "id": 1,
    "title": "Cannot login",
    "description": "...",
    "priority": "high",
    "status": "Open",
    "assignedTo": 2,
    "createdBy": 3,
    "createdAt": "2026-07-28T10:00:00.000Z",
    "updatedAt": "2026-07-28T10:00:00.000Z",
    "assigneeName": "Bob Agent",
    "creatorName": "Carol User"
  }
]
```

---

## GET /tickets/:id

**Purpose:** Ticket detail with comments and allowed transitions

### Response
```json
{
  "id": 1,
  "title": "...",
  "status": "Open",
  "allowedTransitions": ["In Progress", "Cancelled"],
  "comments": [
    { "id": 1, "message": "...", "authorName": "Bob Agent", "createdAt": "..." }
  ]
}
```

### Error Responses
- `404` — Ticket not found

---

## POST /tickets

**Purpose:** Create a new ticket (status defaults to Open)

### Request
```json
{
  "title": "string (required)",
  "description": "string (required)",
  "priority": "low|medium|high|critical (required)",
  "createdBy": 3,
  "assignedTo": 2
}
```

### Validation Rules
- title: non-empty, max 200 chars
- description: non-empty
- priority: enum
- createdBy: valid user id
- assignedTo: optional, valid user id

### Error Responses
- `400` — Validation failed with `details` array

---

## PATCH /tickets/:id

**Purpose:** Update ticket fields and/or status

### Request
```json
{
  "title": "string",
  "description": "string",
  "priority": "low|medium|high|critical",
  "assignedTo": 2,
  "status": "In Progress"
}
```

### Validation Rules
- Same field rules as create
- status: must be valid transition from current status

### Error Responses
- `400` — Validation failure
- `404` — Not found
- `409` — Invalid status transition
```json
{
  "error": "Invalid status transition",
  "currentStatus": "Open",
  "requestedStatus": "Closed",
  "allowedTransitions": ["In Progress", "Cancelled"]
}
```

---

## POST /tickets/:id/comments

**Purpose:** Add a comment to a ticket

### Request
```json
{
  "message": "string (required)",
  "createdBy": 3
}
```

### Error Responses
- `400` — Validation failure
- `404` — Ticket not found
