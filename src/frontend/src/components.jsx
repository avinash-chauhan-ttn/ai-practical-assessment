export function StatusBadge({ status }) {
  const cls = status.toLowerCase().replace(/\s+/g, '-');
  return <span className={`badge badge-${cls}`}>{status}</span>;
}

export function PriorityBadge({ priority }) {
  return <span className={`badge badge-${priority}`}>{priority}</span>;
}

export function ErrorBanner({ error }) {
  if (!error) return null;

  let message = error;
  if (typeof error === 'object') {
    if (error.body?.error === 'Invalid status transition') {
      message = `Cannot change status from "${error.body.currentStatus}" to "${error.body.requestedStatus}". Allowed: ${error.body.allowedTransitions.join(', ') || 'none'}`;
    } else if (error.details) {
      message = error.details.map((d) => d.message).join('; ');
    } else {
      message = error.message || 'An error occurred';
    }
  }

  return <div className="error-banner" role="alert">{message}</div>;
}

export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleString();
}
