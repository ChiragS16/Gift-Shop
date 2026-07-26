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

  /** Archive an order */
  archive: (id) => api.patch(`/orders/${id}/archive`),

  /** Unarchive an order */
  unarchive: (id) => api.patch(`/orders/${id}/unarchive`),

  /** Permanently delete an archived order */
  deleteOrder: (id) => api.delete(`/orders/${id}`),

  /** Resend vendor email */
  resendVendorEmail: (id) => api.post(`/orders/${id}/resend-vendor-email`),

  /** Resend customer email */
  resendCustomerEmail: (id) => api.post(`/orders/${id}/resend-customer-email`),
};
