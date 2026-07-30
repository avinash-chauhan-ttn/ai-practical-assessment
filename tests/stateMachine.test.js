import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { DatabaseSync } from 'node:sqlite';
import request from 'supertest';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const TEST_DB = path.join(__dirname, '../database/test-tickets.db');

function setupTestDb() {
  if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
  const db = new DatabaseSync(TEST_DB);
  db.exec('PRAGMA foreign_keys = ON');
  const schema = fs.readFileSync(path.join(__dirname, '../database/schema.sql'), 'utf8');
  const seed = fs.readFileSync(path.join(__dirname, '../database/seed-data.sql'), 'utf8');
  db.exec(schema);
  db.exec(seed);
  db.close();
}

function loadApp() {
  process.env.DATABASE_PATH = TEST_DB;
  delete require.cache[require.resolve('../src/backend/db')];
  delete require.cache[require.resolve('../src/backend/routes')];
  delete require.cache[require.resolve('../src/backend/schemas')];
  delete require.cache[require.resolve('../src/backend/validation')];
  delete require.cache[require.resolve('../src/backend/server')];
  return require('../src/backend/server');
}

describe('Ticket Status State Machine Integration Tests', () => {
  let app;

  beforeAll(() => {
    app = loadApp();
  });

  beforeEach(() => {
    try {
      const dbModule = require('../src/backend/db');
      dbModule.closeDb();
    } catch {
      // first run
    }
    if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
    setupTestDb();
    app = loadApp();
  });

  afterAll(() => {
    if (fs.existsSync(TEST_DB)) fs.unlinkSync(TEST_DB);
  });

  describe('Valid transitions', () => {
    it('Open -> In Progress succeeds', async () => {
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'In Progress' });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('In Progress');
    });

    it('In Progress -> Resolved succeeds', async () => {
      await request(app).patch('/api/tickets/1').send({ status: 'In Progress' });
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Resolved' });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('Resolved');
    });

    it('Resolved -> Closed succeeds', async () => {
      await request(app).patch('/api/tickets/1').send({ status: 'In Progress' });
      await request(app).patch('/api/tickets/1').send({ status: 'Resolved' });
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Closed' });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('Closed');
    });

    it('Open -> Cancelled succeeds', async () => {
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Cancelled' });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('Cancelled');
    });

    it('In Progress -> Cancelled succeeds', async () => {
      await request(app).patch('/api/tickets/2').send({ status: 'In Progress' });
      const res = await request(app)
        .patch('/api/tickets/2')
        .send({ status: 'Cancelled' });

      expect(res.status).toBe(200);
      expect(res.body.status).toBe('Cancelled');
    });
  });

  describe('Invalid transitions', () => {
    it('Open -> Resolved is rejected with 409', async () => {
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Resolved' });

      expect(res.status).toBe(409);
      expect(res.body.error).toBe('Invalid status transition');
      expect(res.body.currentStatus).toBe('Open');
      expect(res.body.requestedStatus).toBe('Resolved');
      expect(res.body.allowedTransitions).toEqual(['In Progress', 'Cancelled']);
    });

    it('Open -> Closed is rejected with 409', async () => {
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Closed' });

      expect(res.status).toBe(409);
      expect(res.body.error).toBe('Invalid status transition');
    });

    it('Resolved -> In Progress is rejected with 409', async () => {
      const res = await request(app)
        .patch('/api/tickets/3')
        .send({ status: 'In Progress' });

      expect(res.status).toBe(409);
      expect(res.body.currentStatus).toBe('Resolved');
    });

    it('Closed -> Open is rejected with 409', async () => {
      await request(app).patch('/api/tickets/1').send({ status: 'In Progress' });
      await request(app).patch('/api/tickets/1').send({ status: 'Resolved' });
      await request(app).patch('/api/tickets/1').send({ status: 'Closed' });

      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'Open' });

      expect(res.status).toBe(409);
      expect(res.body.allowedTransitions).toEqual([]);
    });

    it('Cancelled -> In Progress is rejected with 409', async () => {
      await request(app).patch('/api/tickets/1').send({ status: 'Cancelled' });

      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ status: 'In Progress' });

      expect(res.status).toBe(409);
      expect(res.body.allowedTransitions).toEqual([]);
    });
  });

  describe('Ticket CRUD and validation', () => {
    it('creates a ticket with valid data', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send({
          title: 'New issue',
          description: 'Something broke',
          priority: 'high',
          createdBy: 3,
          assignedTo: 2,
        });

      expect(res.status).toBe(201);
      expect(res.body.title).toBe('New issue');
      expect(res.body.status).toBe('Open');
    });

    it('rejects ticket creation without required fields', async () => {
      const res = await request(app)
        .post('/api/tickets')
        .send({ title: '', description: 'x', priority: 'low', createdBy: 3 });

      expect(res.status).toBe(400);
      expect(res.body.details.some((d) => d.field === 'title')).toBe(true);
    });

    it('keyword search returns matching tickets', async () => {
      const res = await request(app)
        .get('/api/tickets')
        .query({ search: 'login' });

      expect(res.status).toBe(200);
      expect(res.body.length).toBeGreaterThanOrEqual(1);
      expect(res.body.some((t) => t.title.toLowerCase().includes('login'))).toBe(true);
    });

    it('status filter returns only matching tickets', async () => {
      const res = await request(app)
        .get('/api/tickets')
        .query({ status: 'In Progress' });

      expect(res.status).toBe(200);
      expect(res.body.every((t) => t.status === 'In Progress')).toBe(true);
    });

    it('rejects invalid status filter with 400', async () => {
      const res = await request(app)
        .get('/api/tickets')
        .query({ status: 'Foo' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Invalid status filter');
    });

    it('rejects invalid priority on PATCH with 400', async () => {
      const res = await request(app)
        .patch('/api/tickets/1')
        .send({ priority: 'urgent' });

      expect(res.status).toBe(400);
      expect(res.body.details.some((d) => d.field === 'priority')).toBe(true);
    });

    it('rejects empty comment message with 400', async () => {
      const res = await request(app)
        .post('/api/tickets/1/comments')
        .send({ message: '   ', createdBy: 2 });

      expect(res.status).toBe(400);
      expect(res.body.details.some((d) => d.field === 'message')).toBe(true);
    });
  });
});
