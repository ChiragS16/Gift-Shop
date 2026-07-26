import { useMutation } from '@tanstack/react-query';
import { checkoutApi } from '@/services/checkoutApi';

/**
 * Hook for the full checkout flow:
 * 1. Create Razorpay order
 * 2. Open Razorpay checkout modal
 * 3. Verify payment on success
 */
export function useCheckout() {
  return useMutation({
    mutationFn: async ({ orderData, onRazorpayOpen }) => {
      // Step 1: Create Razorpay order
      const { data: razorpayData } = await checkoutApi.createOrder(orderData);

      // Step 2: Open Razorpay checkout and wait for payment
      const paymentResult = await new Promise((resolve, reject) => {
        const options = {
          key: razorpayData.razorpay_key,
          amount: razorpayData.amount,
          currency: razorpayData.currency,
          name: 'NS Gift Hub',
          description: 'Customized Gift Order',
          order_id: razorpayData.razorpay_order_id,
          handler: (response) => {
            resolve(response);
          },
          modal: {
            ondismiss: () => {
              reject(new Error('Payment cancelled by user'));
            },
          },
          prefill: {
            name: orderData.customer_name,
            email: orderData.customer_email,
            contact: orderData.customer_phone,
          },
          theme: {
            color: '#9667E0',
          },
        };

        // eslint-disable-next-line no-undef
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', (response) => {
          reject(new Error(response.error?.description || 'Payment failed'));
        });

        if (onRazorpayOpen) onRazorpayOpen();
        rzp.open();
      });

      // Step 3: Verify payment on backend
      const verifyResult = await checkoutApi.verifyPayment({
        razorpay_order_id: paymentResult.razorpay_order_id,
        razorpay_payment_id: paymentResult.razorpay_payment_id,
        razorpay_signature: paymentResult.razorpay_signature,
        order_data: orderData,
      });

      return verifyResult.data;
    },
  });
}

/**
 * Hook for uploading customer customization files.
 */
export function useCustomerUpload() {
  return useMutation({
    mutationFn: ({ file, uploadToken }) =>
      checkoutApi.uploadCustomerFile(file, uploadToken),
  });
}
