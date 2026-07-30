const VALID_STATUSES = ['Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled'];

const VALID_TRANSITIONS = {
  Open: ['In Progress', 'Cancelled'],
  'In Progress': ['Resolved', 'Cancelled'],
  Resolved: ['Closed'],
  Closed: [],
  Cancelled: [],
};

function isValidStatus(status) {
  return VALID_STATUSES.includes(status);
}

function canTransition(fromStatus, toStatus) {
  if (!isValidStatus(fromStatus) || !isValidStatus(toStatus)) {
    return false;
  }
  if (fromStatus === toStatus) {
    return true;
  }
  return VALID_TRANSITIONS[fromStatus]?.includes(toStatus) ?? false;
}

function getAllowedTransitions(status) {
  return VALID_TRANSITIONS[status] ?? [];
}

module.exports = {
  VALID_STATUSES,
  VALID_TRANSITIONS,
  isValidStatus,
  canTransition,
  getAllowedTransitions,
};
