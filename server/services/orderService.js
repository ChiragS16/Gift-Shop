import pool from '../config/database.js';
import * as tempUploadService from './tempUploadService.js';

/**
 * Generate the next order number in format NS1001, NS1002, etc.
 * @param {Object} connection - Database connection (for use within transaction)
 * @returns {Promise<string>}
 */
async function generateOrderNumber(connection) {
  const [rows] = await connection.query(
    'SELECT MAX(id) as max_id FROM orders'
  );
  const nextId = (rows[0].max_id || 0) + 1;
  return `NS${1000 + nextId}`;
}

/**
 * Create a full order with items, options, and link temp uploads.
 * Uses a database transaction for atomicity.
 *
 * @param {Object} data - Order data from checkout
 * @param {string|null} uploadToken - Token for customer uploads
 * @returns {Promise<Object>} Created order
 */
export async function createOrder(data, uploadToken = null) {
  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    // Insert order
    const [orderResult] = await connection.query(
      `INSERT INTO orders (
        customer_name, customer_email, customer_phone, customer_phone_alt,
        shipping_address, address_line_1, address_line_2, city, state, postal_code, country,
        subtotal, shipping_fee, discount, total,
        status, payment_status,
        razorpay_order_id, razorpay_payment_id, razorpay_signature,
        notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.customer_name,
        data.customer_email || null,
        data.customer_phone,
        data.customer_phone_alt || null,
        // Compose full shipping address for backward compat
        [data.address_line_1, data.address_line_2, data.city, data.state, data.postal_code, data.country]
          .filter(Boolean).join(', '),
        data.address_line_1,
        data.address_line_2 || null,
        data.city || null,
        data.state || null,
        data.postal_code || null,
        data.country || 'India',
        data.subtotal,
        data.shipping_fee || 0,
        data.discount || 0,
        data.total,
        'pending',
        data.payment_status || 'paid',
        data.razorpay_order_id || null,
        data.razorpay_payment_id || null,
        data.razorpay_signature || null,
        data.notes || null,
      ]
    );
    const orderId = orderResult.insertId;

    // Generate and set order number
    const orderNumber = `NS${1000 + orderId}`;
    await connection.query(
      'UPDATE orders SET order_number = ? WHERE id = ?',
      [orderNumber, orderId]
    );

    // Insert order items with snapshots
    for (const item of data.items) {
      const [itemResult] = await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, total_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.product_id, item.product_name, item.quantity, item.unit_price, item.total_price]
      );
      const orderItemId = itemResult.insertId;

      // Insert selected options as snapshots
      if (item.selected_options && item.selected_options.length > 0) {
        const optionValues = item.selected_options.map(opt => [
          orderItemId,
          opt.option_id,
          opt.option_name || '',
          opt.value_id || null,
          opt.value_label || null,
          opt.custom_value || null,
          opt.file_url || null,
          opt.price_modifier || 0,
        ]);
        await connection.query(
          `INSERT INTO order_item_options (order_item_id, option_id, option_name, value_id, value_label, custom_value, file_url, price_modifier) VALUES ?`,
          [optionValues]
        );
      }
    }

    // Link temp uploads to this order
    if (uploadToken) {
      await tempUploadService.linkUploadsToOrder(uploadToken, orderId);
    }

    await connection.commit();
    return getOrderById(orderId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Get all orders with filtering, search, and pagination.
 */
export async function getAllOrders(filters = {}) {
  let query = 'SELECT * FROM orders WHERE 1=1';
  const params = [];

  // Archive filter
  if (filters.archived === 'true' || filters.archived === true) {
    query += ' AND is_archived = 1';
  } else {
    query += ' AND is_archived = 0';
  }

  // Status filter
  if (filters.status) {
    query += ' AND status = ?';
    params.push(filters.status);
  }

  // Payment status filter
  if (filters.payment_status) {
    query += ' AND payment_status = ?';
    params.push(filters.payment_status);
  }

  // Search (order number, name, phone, email)
  if (filters.search) {
    query += ' AND (order_number LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ? OR customer_email LIKE ?)';
    const s = `%${filters.search}%`;
    params.push(s, s, s, s);
  }

  query += ' ORDER BY created_at DESC';

  if (filters.limit) {
    query += ' LIMIT ?';
    params.push(parseInt(filters.limit));
  }

  const [orders] = await pool.query(query, params);
  return orders;
}

/**
 * Get a single order by ID with full item, option, and upload details.
 */
export async function getOrderById(id) {
  const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
  if (orders.length === 0) return null;

  const order = orders[0];

  // Fetch items
  const [items] = await pool.query(
    'SELECT * FROM order_items WHERE order_id = ?',
    [order.id]
  );

  if (items.length > 0) {
    const itemIds = items.map(i => i.id);
    const [options] = await pool.query(
      'SELECT * FROM order_item_options WHERE order_item_id IN (?)',
      [itemIds]
    );

    for (const item of items) {
      item.selected_options = options.filter(o => o.order_item_id === item.id);
    }
  }

  order.items = items;

  // Fetch temp uploads count (for reference)
  const [uploads] = await pool.query(
    'SELECT COUNT(*) as count FROM temp_uploads WHERE order_id = ?',
    [order.id]
  );
  order.upload_count = uploads[0].count;

  return order;
}

/**
 * Update order status.
 */
export async function updateOrderStatus(id, status) {
  const [result] = await pool.query(
    'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
    [status, id]
  );
  if (result.affectedRows === 0) return null;
  return getOrderById(id);
}

/**
 * Archive an order (soft delete).
 */
export async function archiveOrder(id) {
  const [result] = await pool.query(
    'UPDATE orders SET is_archived = 1, updated_at = NOW() WHERE id = ?',
    [id]
  );
  if (result.affectedRows === 0) return null;
  return getOrderById(id);
}

/**
 * Unarchive an order.
 */
export async function unarchiveOrder(id) {
  const [result] = await pool.query(
    'UPDATE orders SET is_archived = 0, updated_at = NOW() WHERE id = ?',
    [id]
  );
  if (result.affectedRows === 0) return null;
  return getOrderById(id);
}

/**
 * Permanently delete an order and all associated data.
 * Only allowed for archived orders.
 */
export async function deleteOrder(id) {
  // Verify order exists and is archived
  const [orders] = await pool.query(
    'SELECT id, is_archived FROM orders WHERE id = ?',
    [id]
  );
  if (orders.length === 0) return { success: false, error: 'Order not found' };
  if (!orders[0].is_archived) return { success: false, error: 'Only archived orders can be permanently deleted' };

  // Delete temp uploads (files + DB records)
  await tempUploadService.deleteUploadsByOrderId(id);

  // Delete order (cascades to items and item options via FK)
  await pool.query('DELETE FROM orders WHERE id = ?', [id]);

  return { success: true };
}

/**
 * Update email delivery status for an order.
 * @param {number} orderId
 * @param {'vendor'|'customer'} type
 * @param {'pending'|'sent'|'failed'|'skipped'} status
 */
export async function updateEmailStatus(orderId, type, status) {
  const column = type === 'vendor' ? 'vendor_email_status' : 'customer_email_status';
  await pool.query(
    `UPDATE orders SET ${column} = ?, updated_at = NOW() WHERE id = ?`,
    [status, orderId]
  );
}
