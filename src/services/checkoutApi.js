import api from './api';

export const checkoutApi = {
  /** Create a Razorpay order for payment */
  createOrder: (data) => api.post('/checkout/create-order', data),

  /** Verify payment and finalize order */
  verifyPayment: (data) => api.post('/checkout/verify-payment', data),

  /** Upload a customer customization file */
  uploadCustomerFile: async (file, uploadToken = null) => {
    const formData = new FormData();
    formData.append('file', file);
    if (uploadToken) {
      formData.append('upload_token', uploadToken);
    }

    const response = await api.post('/customer-upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
