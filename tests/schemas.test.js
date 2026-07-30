import { describe, it, expect } from 'vitest';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { parseCreateTicket, parseUpdateTicket, parseCreateComment } = require('../src/backend/schemas');

describe('Zod schemas', () => {
  describe('parseCreateTicket', () => {
    it('accepts valid payload and coerces numeric ids', () => {
      const result = parseCreateTicket({
        title: '  Login issue  ',
        description: 'Cannot sign in',
        priority: 'high',
        createdBy: '3',
        assignedTo: '2',
      });

      expect(result.success).toBe(true);
      expect(result.data.title).toBe('Login issue');
      expect(result.data.createdBy).toBe(3);
      expect(result.data.assignedTo).toBe(2);
    });

    it('rejects missing title', () => {
      const result = parseCreateTicket({
        title: '',
        description: 'x',
        priority: 'low',
        createdBy: 3,
      });

      expect(result.success).toBe(false);
      expect(result.errors.some((e) => e.field === 'title')).toBe(true);
    });

    it('rejects invalid priority', () => {
      const result = parseCreateTicket({
        title: 'Test',
        description: 'x',
        priority: 'urgent',
        createdBy: 3,
      });

      expect(result.success).toBe(false);
      expect(result.errors.some((e) => e.field === 'priority')).toBe(true);
    });
  });

  describe('parseUpdateTicket', () => {
    it('accepts partial updates', () => {
      const result = parseUpdateTicket({ priority: 'critical' });
      expect(result.success).toBe(true);
      expect(result.data.priority).toBe('critical');
    });

    it('rejects empty patch body', () => {
      const result = parseUpdateTicket({});
      expect(result.success).toBe(false);
    });

    it('rejects invalid status value', () => {
      const result = parseUpdateTicket({ status: 'Foo' });
      expect(result.success).toBe(false);
      expect(result.errors.some((e) => e.field === 'status')).toBe(true);
    });
  });

  describe('parseCreateComment', () => {
    it('requires message and createdBy', () => {
      const result = parseCreateComment({ message: '   ', createdBy: 2 });
      expect(result.success).toBe(false);
      expect(result.errors.some((e) => e.field === 'message')).toBe(true);
    });
  });
});
