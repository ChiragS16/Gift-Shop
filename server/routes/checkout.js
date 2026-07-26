import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validate } from '../middleware/validate.js';
import * as paymentService from '../services/paymentService.js';
import * as orderService from '../services/orderService.js';
import * as emailService from '../services/emailService.js';

const router = Router();

// ── Validation Schemas ──────────────────────────────────────────

const selectedOptionSchema = z.object({
  option_id: z.number(),
  option_name: z.string().default(''),
  value_id: z.number().nullable().optional(),
  value_label: z.string().nullable().optional(),
  custom_value: z.string().nullable().optional(),
  file_url: z.string().nullable().optional(),
  price_modifier: z.number().default(0),
});

const orderItemSchema = z.object({
  product_id: z.number(),
  product_name: z.string(),
  quantity: z.number().min(1),
  unit_price: z.number().min(0),
  total_price: z.number().min(0),
  selected_options: z.array(selectedOptionSchema).default([]),
});

const createOrderSchema = z.object({
  customer_name: z.string().min(1, 'Name is required'),
  customer_email: z.string().email('Valid email is required'),
  customer_phone: z.string().min(10, 'Valid phone number required'),
  customer_phone_alt: z.string().optional().nullable(),
  address_line_1: z.string().min(1, 'Address is required'),
  address_line_2: z.string().optional().nullable(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postal_code: z.string().min(1, 'Pincode is required'),
  country: z.string().default('India'),
  subtotal: z.number().min(0),
  shipping_fee: z.number().default(0),
  discount: z.number().default(0),
  total: z.number().min(0),
  notes: z.string().optional().nullable(),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
  upload_token: z.string().optional().nullable(),
});

const verifyPaymentSchema = z.object({
  razorpay_order_id: z.string().min(1),
  razorpay_payment_id: z.string().min(1),
  razorpay_signature: z.string().min(1),
  order_data: createOrderSchema,
});

// ── Routes ──────────────────────────────────────────────────────

/**
 * POST /api/checkout/create-order
 * Creates a Razorpay order. Returns order ID and key for frontend.
 */
router.post('/create-order', validate(createOrderSchema), asyncHandler(async (req, res) => {
  const data = req.body;

  // Create Razorpay order
  const receipt = `receipt_${Date.now()}`;
  const razorpayOrder = await paymentService.createRazorpayOrder(data.total, receipt);

  res.json({
    success: true,
    data: {
      razorpay_order_id: razorpayOrder.id,
      razorpay_key: process.env.RAZORPAY_KEY_ID,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
    },
  });
}));

/**
 * POST /api/checkout/verify-payment
 * Verifies Razorpay signature → saves order → triggers emails.
 * This is the single source of truth — never trust frontend payment success.
 */
router.post('/verify-payment', validate(verifyPaymentSchema), asyncHandler(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, order_data } = req.body;

  // Step 1: Verify payment signature
  const isValid = paymentService.verifyPaymentSignature(
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature
  );

  if (!isValid) {
    return res.status(400).json({
      success: false,
      error: 'Payment verification failed. Invalid signature.',
    });
  }

  // Step 2: Save order with payment details (transactional)
  const orderPayload = {
    ...order_data,
    payment_status: 'paid',
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  };

  const order = await orderService.createOrder(orderPayload, order_data.upload_token || null);

  // Step 3: Send emails asynchronously (don't block response)
  setImmediate(async () => {
    // Vendor email
    const vendorSent = await emailService.sendVendorOrderEmail(order);
    await orderService.updateEmailStatus(order.id, 'vendor', vendorSent ? 'sent' : 'failed');

    // Customer email
    if (order.customer_email) {
      const customerSent = await emailService.sendCustomerConfirmationEmail(order);
      await orderService.updateEmailStatus(order.id, 'customer', customerSent ? 'sent' : 'failed');
    } else {
      await orderService.updateEmailStatus(order.id, 'customer', 'skipped');
    }
  });

  res.status(201).json({
    success: true,
    data: {
      order_id: order.id,
      order_number: order.order_number,
      payment_status: 'paid',
    },
  });
}));

export default router;
