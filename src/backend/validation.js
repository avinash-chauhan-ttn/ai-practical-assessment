const {
  parseCreateTicket,
  parseUpdateTicket,
  parseCreateComment,
} = require('./schemas');

/** @deprecated Use parseCreateTicket from schemas.js — kept for route compatibility */
function validateCreateTicket(body) {
  const result = parseCreateTicket(body);
  return result.success ? [] : result.errors;
}

function validateUpdateTicket(body) {
  const result = parseUpdateTicket(body);
  return result.success ? [] : result.errors;
}

function validateComment(body) {
  const result = parseCreateComment(body);
  return result.success ? [] : result.errors;
}

module.exports = {
  parseCreateTicket,
  parseUpdateTicket,
  parseCreateComment,
  validateCreateTicket,
  validateUpdateTicket,
  validateComment,
};
