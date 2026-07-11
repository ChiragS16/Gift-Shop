import api from './api';

export const orderApi = {
  /** Create a new order */
  create: (data) => api.post('/orders', data),

  /** Get all orders (admin) */
  getAll: (params = {}) => api.get('/orders', { params }),

  /** Get a single order by ID */
  getById: (id) => api.get(`/orders/${id}`),

  /** Update order status */
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};
