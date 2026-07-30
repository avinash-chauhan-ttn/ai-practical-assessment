import { describe, it, expect } from 'vitest';
import {
  canTransition,
  getAllowedTransitions,
  isValidStatus,
} from '../src/backend/stateMachine.js';

describe('stateMachine unit tests', () => {
  describe('isValidStatus', () => {
    it('accepts all defined statuses', () => {
      expect(isValidStatus('Open')).toBe(true);
      expect(isValidStatus('In Progress')).toBe(true);
      expect(isValidStatus('Resolved')).toBe(true);
      expect(isValidStatus('Closed')).toBe(true);
      expect(isValidStatus('Cancelled')).toBe(true);
    });

    it('rejects unknown statuses', () => {
      expect(isValidStatus('Pending')).toBe(false);
      expect(isValidStatus('')).toBe(false);
    });
  });

  describe('canTransition', () => {
    it('allows valid transitions', () => {
      expect(canTransition('Open', 'In Progress')).toBe(true);
      expect(canTransition('In Progress', 'Resolved')).toBe(true);
      expect(canTransition('Resolved', 'Closed')).toBe(true);
      expect(canTransition('Open', 'Cancelled')).toBe(true);
    });

    it('rejects invalid transitions', () => {
      expect(canTransition('Open', 'Closed')).toBe(false);
      expect(canTransition('Open', 'Resolved')).toBe(false);
      expect(canTransition('Closed', 'Open')).toBe(false);
      expect(canTransition('Cancelled', 'In Progress')).toBe(false);
    });

    it('allows same-status no-op', () => {
      expect(canTransition('Open', 'Open')).toBe(true);
      expect(canTransition('Closed', 'Closed')).toBe(true);
    });
  });

  describe('getAllowedTransitions', () => {
    it('returns outgoing transitions for active statuses', () => {
      expect(getAllowedTransitions('Open')).toEqual(['In Progress', 'Cancelled']);
      expect(getAllowedTransitions('In Progress')).toEqual(['Resolved', 'Cancelled']);
      expect(getAllowedTransitions('Resolved')).toEqual(['Closed']);
    });

    it('returns empty array for terminal statuses', () => {
      expect(getAllowedTransitions('Closed')).toEqual([]);
      expect(getAllowedTransitions('Cancelled')).toEqual([]);
    });
  });
});
