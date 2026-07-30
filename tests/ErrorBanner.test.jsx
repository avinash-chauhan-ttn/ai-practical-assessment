import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBanner } from '../src/frontend/src/components.jsx';

describe('ErrorBanner', () => {
  it('renders 409 invalid transition with allowed transitions', () => {
    const error = {
      message: 'Invalid status transition',
      status: 409,
      body: {
        error: 'Invalid status transition',
        currentStatus: 'Open',
        requestedStatus: 'Closed',
        allowedTransitions: ['In Progress', 'Cancelled'],
      },
    };

    render(<ErrorBanner error={error} />);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Cannot change status from "Open" to "Closed"');
    expect(alert).toHaveTextContent('In Progress, Cancelled');
  });

  it('renders Zod validation details from API', () => {
    const error = {
      message: 'Validation failed',
      details: [
        { field: 'title', message: 'Title is required' },
        { field: 'description', message: 'Description is required' },
      ],
    };

    render(<ErrorBanner error={error} />);

    expect(screen.getByRole('alert')).toHaveTextContent('Title is required');
    expect(screen.getByRole('alert')).toHaveTextContent('Description is required');
  });
});
