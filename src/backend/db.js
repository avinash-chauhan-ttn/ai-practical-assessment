const path = require('path');
const { DatabaseSync } = require('node:sqlite');

let db = null;

function getDb() {
  if (!db) {
    const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '../../database/tickets.db');
    db = new DatabaseSync(dbPath);
    db.exec('PRAGMA foreign_keys = ON');
  }
  return db;
}

function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

function setDb(database) {
  db = database;
}

function mapTicketRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    priority: row.priority,
    status: row.status,
    assignedTo: row.assigned_to,
    createdBy: row.created_by,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapUserRow(row) {
  if (!row) return null;
  return { id: row.id, name: row.name, email: row.email, role: row.role };
}

function mapCommentRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    ticketId: row.ticket_id,
    message: row.message,
    createdBy: row.created_by,
    createdAt: row.created_at,
  };
}

function getAllUsers() {
  const rows = getDb().prepare('SELECT * FROM users ORDER BY name').all();
  return rows.map(mapUserRow);
}

function getUserById(id) {
  const row = getDb().prepare('SELECT * FROM users WHERE id = ?').get(id);
  return mapUserRow(row);
}

function getAllTickets({ status, search } = {}) {
  let sql = `
    SELECT t.*, u.name AS assignee_name, c.name AS creator_name
    FROM tickets t
    LEFT JOIN users u ON t.assigned_to = u.id
    JOIN users c ON t.created_by = c.id
    WHERE 1=1
  `;
  const params = [];

  if (status) {
    sql += ' AND t.status = ?';
    params.push(status);
  }

  if (search) {
    sql += ' AND (t.title LIKE ? OR t.description LIKE ?)';
    const term = `%${search}%`;
    params.push(term, term);
  }

  sql += ' ORDER BY t.updated_at DESC';

  const rows = getDb().prepare(sql).all(...params);
  return rows.map((row) => ({
    ...mapTicketRow(row),
    assigneeName: row.assignee_name,
    creatorName: row.creator_name,
  }));
}

function getTicketById(id) {
  const row = getDb()
    .prepare(
      `SELECT t.*, u.name AS assignee_name, c.name AS creator_name
       FROM tickets t
       LEFT JOIN users u ON t.assigned_to = u.id
       JOIN users c ON t.created_by = c.id
       WHERE t.id = ?`
    )
    .get(id);

  if (!row) return null;

  const comments = getDb()
    .prepare(
      `SELECT cm.*, u.name AS author_name
       FROM comments cm
       JOIN users u ON cm.created_by = u.id
       WHERE cm.ticket_id = ?
       ORDER BY cm.created_at ASC`
    )
    .all(id);

  return {
    ...mapTicketRow(row),
    assigneeName: row.assignee_name,
    creatorName: row.creator_name,
    comments: comments.map((c) => ({
      ...mapCommentRow(c),
      authorName: c.author_name,
    })),
  };
}

function createTicket({ title, description, priority, assignedTo, createdBy }) {
  const result = getDb()
    .prepare(
      `INSERT INTO tickets (title, description, priority, assigned_to, created_by)
       VALUES (?, ?, ?, ?, ?)`
    )
    .run(title.trim(), description.trim(), priority, assignedTo ?? null, createdBy);

  return getTicketById(result.lastInsertRowid);
}

function updateTicket(id, fields) {
  const existing = getTicketById(id);
  if (!existing) return null;

  const updates = [];
  const params = [];

  if (fields.title !== undefined) {
    updates.push('title = ?');
    params.push(fields.title.trim());
  }
  if (fields.description !== undefined) {
    updates.push('description = ?');
    params.push(fields.description.trim());
  }
  if (fields.priority !== undefined) {
    updates.push('priority = ?');
    params.push(fields.priority);
  }
  if (fields.assignedTo !== undefined) {
    updates.push('assigned_to = ?');
    params.push(fields.assignedTo);
  }
  if (fields.status !== undefined) {
    updates.push('status = ?');
    params.push(fields.status);
  }

  if (updates.length === 0) return existing;

  updates.push("updated_at = datetime('now')");
  params.push(id);

  getDb()
    .prepare(`UPDATE tickets SET ${updates.join(', ')} WHERE id = ?`)
    .run(...params);

  return getTicketById(id);
}

function addComment(ticketId, { message, createdBy }) {
  const result = getDb()
    .prepare('INSERT INTO comments (ticket_id, message, created_by) VALUES (?, ?, ?)')
    .run(ticketId, message.trim(), createdBy);

  const row = getDb()
    .prepare(
      `SELECT cm.*, u.name AS author_name
       FROM comments cm
       JOIN users u ON cm.created_by = u.id
       WHERE cm.id = ?`
    )
    .get(result.lastInsertRowid);

  return { ...mapCommentRow(row), authorName: row.author_name };
}

module.exports = {
  getDb,
  setDb,
  closeDb,
  getAllUsers,
  getUserById,
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  addComment,
};
