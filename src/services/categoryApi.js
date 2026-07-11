import api from './api';

export const categoryApi = {
  /** Get all categories */
  getAll: () => api.get('/categories'),

  /** Create a new category */
  create: (data) => api.post('/categories', data),

  /** Update a category */
  update: (id, data) => api.put(`/categories/${id}`, data),

  /** Delete a category */
  delete: (id) => api.delete(`/categories/${id}`),
};
