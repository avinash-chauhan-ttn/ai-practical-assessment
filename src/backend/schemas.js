const { z } = require('zod');

const prioritySchema = z.enum(['low', 'medium', 'high', 'critical']);
const statusSchema = z.enum(['Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled']);
const userIdSchema = z.coerce.number().int().positive();

const createTicketSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(200, 'Title must be 200 characters or fewer'),
  description: z.string().trim().min(1, 'Description is required'),
  priority: prioritySchema,
  createdBy: userIdSchema,
  assignedTo: userIdSchema.nullable().optional(),
});

const updateTicketSchema = z
  .object({
    title: z.string().trim().min(1, 'Title cannot be empty').max(200, 'Title must be 200 characters or fewer'),
    description: z.string().trim().min(1, 'Description cannot be empty'),
    priority: prioritySchema,
    assignedTo: userIdSchema.nullable(),
    status: statusSchema,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'At least one field is required',
  });

const createCommentSchema = z.object({
  message: z.string().trim().min(1, 'Comment message is required'),
  createdBy: userIdSchema,
});

function formatZodErrors(error) {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || 'body',
    message: issue.message,
  }));
}

function parseSchema(schema, data) {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data };
  }
  return { success: false, errors: formatZodErrors(result.error) };
}

module.exports = {
  prioritySchema,
  statusSchema,
  createTicketSchema,
  updateTicketSchema,
  createCommentSchema,
  formatZodErrors,
  parseCreateTicket: (data) => parseSchema(createTicketSchema, data),
  parseUpdateTicket: (data) => parseSchema(updateTicketSchema, data),
  parseCreateComment: (data) => parseSchema(createCommentSchema, data),
};
