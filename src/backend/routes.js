const express = require('express');
const db = require('./db');
const { canTransition, getAllowedTransitions, isValidStatus } = require('./stateMachine');
const {
  parseCreateTicket,
  parseUpdateTicket,
  parseCreateComment,
} = require('./validation');

const router = express.Router();

function sendValidationError(res, errors) {
  return res.status(400).json({ error: 'Validation failed', details: errors });
}

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.get('/users', (_req, res) => {
  res.json(db.getAllUsers());
});

router.get('/tickets', (req, res) => {
  const { status, search } = req.query;
  if (status && !isValidStatus(status)) {
    return res.status(400).json({ error: 'Invalid status filter' });
  }
  const tickets = db.getAllTickets({ status, search });
  res.json(tickets);
});

router.get('/tickets/:id', (req, res) => {
  const ticket = db.getTicketById(Number(req.params.id));
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }
  res.json({
    ...ticket,
    allowedTransitions: getAllowedTransitions(ticket.status),
  });
});

router.post('/tickets', (req, res) => {
  const parsed = parseCreateTicket(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.errors);

  const { title, description, priority, createdBy, assignedTo } = parsed.data;

  if (!db.getUserById(createdBy)) {
    return res.status(400).json({ error: 'createdBy user does not exist' });
  }

  if (assignedTo != null && !db.getUserById(assignedTo)) {
    return res.status(400).json({ error: 'assignedTo user does not exist' });
  }

  const ticket = db.createTicket({
    title,
    description,
    priority,
    assignedTo: assignedTo ?? null,
    createdBy,
  });

  res.status(201).json(ticket);
});

router.patch('/tickets/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = db.getTicketById(id);
  if (!existing) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const parsed = parseUpdateTicket(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.errors);

  const updates = parsed.data;

  if (updates.assignedTo != null && !db.getUserById(updates.assignedTo)) {
    return res.status(400).json({ error: 'assignedTo user does not exist' });
  }

  if (updates.status !== undefined) {
    if (!isValidStatus(updates.status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }
    if (!canTransition(existing.status, updates.status)) {
      return res.status(409).json({
        error: 'Invalid status transition',
        currentStatus: existing.status,
        requestedStatus: updates.status,
        allowedTransitions: getAllowedTransitions(existing.status),
      });
    }
  }

  const updated = db.updateTicket(id, updates);

  res.json({
    ...updated,
    allowedTransitions: getAllowedTransitions(updated.status),
  });
});

router.post('/tickets/:id/comments', (req, res) => {
  const ticketId = Number(req.params.id);
  const ticket = db.getTicketById(ticketId);
  if (!ticket) {
    return res.status(404).json({ error: 'Ticket not found' });
  }

  const parsed = parseCreateComment(req.body);
  if (!parsed.success) return sendValidationError(res, parsed.errors);

  const { message, createdBy } = parsed.data;

  if (!db.getUserById(createdBy)) {
    return res.status(400).json({ error: 'createdBy user does not exist' });
  }

  const comment = db.addComment(ticketId, { message, createdBy });

  res.status(201).json(comment);
});

module.exports = router;
