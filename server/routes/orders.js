import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validate } from '../middleware/validate.js';
import * as orderService from '../services/orderService.js';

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
  customer_email: z.string().email().optional().nullable(),
  customer_phone: z.string().min(1, 'Phone is required'),
  shipping_address: z.string().min(1, 'Address is required'),
  city: z.string().optional().nullable(),
  postal_code: z.string().optional().nullable(),
  subtotal: z.number().min(0),
  shipping_fee: z.number().default(0),
  discount: z.number().default(0),
  total: z.number().min(0),
  notes: z.string().optional().nullable(),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
});

const updateStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']),
});

// ── Routes ──────────────────────────────────────────────────────

// POST /api/orders - Create order
router.post('/', validate(createOrderSchema), asyncHandler(async (req, res) => {
  const order = await orderService.createOrder(req.body);
  res.status(201).json({ success: true, data: order });
}));

// GET /api/orders - List orders (admin)
router.get('/', asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status || undefined,
    limit: req.query.limit || undefined,
  };
  const orders = await orderService.getAllOrders(filters);
  res.json({ success: true, data: orders });
}));

// GET /api/orders/:id - Get single order
router.get('/:id', asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(parseInt(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
}));

// PATCH /api/orders/:id/status - Update order status
router.patch('/:id/status', validate(updateStatusSchema), asyncHandler(async (req, res) => {
  const order = await orderService.updateOrderStatus(parseInt(req.params.id), req.body.status);

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
}));

export default router;
