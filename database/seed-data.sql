-- Seed users (no user-management UI required)
INSERT OR IGNORE INTO users (id, name, email, role) VALUES
  (1, 'Alice Admin', 'alice@example.com', 'admin'),
  (2, 'Bob Agent', 'bob@example.com', 'agent'),
  (3, 'Carol User', 'carol@example.com', 'user'),
  (4, 'Dave Agent', 'dave@example.com', 'agent');

INSERT OR IGNORE INTO tickets (id, title, description, priority, status, assigned_to, created_by, created_at, updated_at) VALUES
  (1, 'Cannot login to portal', 'User reports 500 error when attempting to log in via SSO.', 'high', 'Open', 2, 3, datetime('now', '-2 days'), datetime('now', '-2 days')),
  (2, 'Email notifications delayed', 'Support emails arriving 30+ minutes late.', 'medium', 'In Progress', 4, 1, datetime('now', '-1 days'), datetime('now', '-6 hours')),
  (3, 'Export CSV broken', 'CSV export returns empty file for large datasets.', 'low', 'Resolved', 2, 3, datetime('now', '-5 days'), datetime('now', '-1 days'));

INSERT OR IGNORE INTO comments (id, ticket_id, message, created_by, created_at) VALUES
  (1, 1, 'Reproduced on staging. Checking auth service logs.', 2, datetime('now', '-1 days')),
  (2, 2, 'Identified queue backlog. Scaling workers.', 4, datetime('now', '-5 hours')),
  (3, 3, 'Fix deployed. Awaiting user confirmation.', 2, datetime('now', '-12 hours'));
