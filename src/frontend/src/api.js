import axios from 'axios';

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const data = error.response?.data ?? {};
    const apiError = new Error(data.error || error.message || 'Request failed');
    apiError.status = error.response?.status;
    apiError.details = data.details;
    apiError.body = data;
    throw apiError;
  }
);

export const api = {
  getTickets: (params = {}) =>
    client.get('/tickets', {
      params: {
        ...(params.search ? { search: params.search } : {}),
        ...(params.status ? { status: params.status } : {}),
      },
    }),

  getTicket: (id) => client.get(`/tickets/${id}`),

  createTicket: (body) => client.post('/tickets', body),

  updateTicket: (id, body) => client.patch(`/tickets/${id}`, body),

  addComment: (id, body) => client.post(`/tickets/${id}/comments`, body),

  getUsers: () => client.get('/users'),
};
