import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validate } from '../middleware/validate.js';
import * as orderService from '../services/orderService.js';
import * as emailService from '../services/emailService.js';

const router = Router();

// ── Validation Schemas ──────────────────────────────────────────

const updateStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'in_production', 'ready', 'shipped', 'delivered', 'cancelled']),
});

// ── Routes ──────────────────────────────────────────────────────

// GET /api/orders - List orders (admin)
router.get('/', asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status || undefined,
    payment_status: req.query.payment_status || undefined,
    search: req.query.search || undefined,
    archived: req.query.archived || undefined,
    limit: req.query.limit || undefined,
  };
  const orders = await orderService.getAllOrders(filters);
  res.json({ success: true, data: orders });
}));

// GET /api/orders/:id - Get single order with full details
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

// PATCH /api/orders/:id/archive - Archive an order
router.patch('/:id/archive', asyncHandler(async (req, res) => {
  const order = await orderService.archiveOrder(parseInt(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
}));

// PATCH /api/orders/:id/unarchive - Unarchive an order
router.patch('/:id/unarchive', asyncHandler(async (req, res) => {
  const order = await orderService.unarchiveOrder(parseInt(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  res.json({ success: true, data: order });
}));

// DELETE /api/orders/:id - Permanently delete an archived order
router.delete('/:id', asyncHandler(async (req, res) => {
  const result = await orderService.deleteOrder(parseInt(req.params.id));

  if (!result.success) {
    return res.status(400).json({ success: false, error: result.error });
  }

  res.json({ success: true, message: 'Order permanently deleted' });
}));

// POST /api/orders/:id/resend-vendor-email - Resend vendor email
router.post('/:id/resend-vendor-email', asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(parseInt(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  const sent = await emailService.sendVendorOrderEmail(order);
  await orderService.updateEmailStatus(order.id, 'vendor', sent ? 'sent' : 'failed');

  res.json({
    success: sent,
    message: sent ? 'Vendor email sent successfully' : 'Failed to send vendor email',
  });
}));

// POST /api/orders/:id/resend-customer-email - Resend customer email
router.post('/:id/resend-customer-email', asyncHandler(async (req, res) => {
  const order = await orderService.getOrderById(parseInt(req.params.id));

  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }

  if (!order.customer_email) {
    return res.status(400).json({ success: false, error: 'No customer email on file' });
  }

  const sent = await emailService.sendCustomerConfirmationEmail(order);
  await orderService.updateEmailStatus(order.id, 'customer', sent ? 'sent' : 'failed');

  res.json({
    success: sent,
    message: sent ? 'Customer email sent successfully' : 'Failed to send customer email',
  });
}));

export default router;
