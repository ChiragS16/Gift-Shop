import crypto from 'crypto';
import razorpay from '../config/razorpay.js';

/**
 * Create a Razorpay order.
 * @param {number} amount - Amount in INR (will be converted to paise)
 * @param {string} receipt - Unique receipt identifier
 * @returns {Promise<Object>} Razorpay order object
 */
export async function createRazorpayOrder(amount, receipt) {
  const options = {
    amount: Math.round(amount * 100), // Razorpay expects paise
    currency: 'INR',
    receipt,
    payment_capture: 1, // Auto capture
  };

  return razorpay.orders.create(options);
}

/**
 * Verify Razorpay payment signature using HMAC-SHA256.
 * Never trust the frontend — always verify server-side.
 *
 * @param {string} razorpayOrderId
 * @param {string} razorpayPaymentId
 * @param {string} razorpaySignature
 * @returns {boolean} True if signature is valid
 */
export function verifyPaymentSignature(razorpayOrderId, razorpayPaymentId, razorpaySignature) {
  const body = `${razorpayOrderId}|${razorpayPaymentId}`;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  return expectedSignature === razorpaySignature;
}
