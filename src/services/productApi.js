import api from './api';

export const productApi = {
  /** Get all products with optional filters */
  getAll: (params = {}) => api.get('/products', { params }),

  /** Get a single product by slug */
  getBySlug: (slug) => api.get(`/products/${slug}`),

  /** Get a single product by ID (admin) */
  getById: (id) => api.get(`/products/${id}`),

  /** Create a new product */
  create: (data) => api.post('/products', data),

  /** Update an existing product */
  update: (id, data) => api.put(`/products/${id}`, data),

  /** Toggle product status */
  updateStatus: (id, status) => api.patch(`/products/${id}/status`, { status }),

  /** Soft-delete a product */
  delete: (id) => api.delete(`/products/${id}`),
};
