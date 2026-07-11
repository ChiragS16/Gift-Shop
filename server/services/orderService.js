import pool from '../config/database.js';

/**
 * Create an order with items and their selected options.
 * Uses transaction for atomicity.
 */
export async function createOrder(data) {
  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    // Insert order
    const [orderResult] = await connection.query(
      `INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, city, postal_code, subtotal, shipping_fee, discount, total, notes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.customer_name,
        data.customer_email || null,
        data.customer_phone,
        data.shipping_address,
        data.city || null,
        data.postal_code || null,
        data.subtotal,
        data.shipping_fee || 0,
        data.discount || 0,
        data.total,
        data.notes || null,
      ]
    );
    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of data.items) {
      const [itemResult] = await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, total_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [orderId, item.product_id, item.product_name, item.quantity, item.unit_price, item.total_price]
      );
      const orderItemId = itemResult.insertId;

      // Insert selected options for this item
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
 * Get all orders with basic info.
 */
export async function getAllOrders(filters = {}) {
  let query = 'SELECT * FROM orders WHERE 1=1';
  const params = [];

  if (filters.status) {
    query += ' AND status = ?';
    params.push(filters.status);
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
 * Get a single order by ID with full item and option details.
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
  return order;
}

/**
 * Update order status.
 */
export async function updateOrderStatus(id, status) {
  await pool.query(
    'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?',
    [status, id]
  );
  return getOrderById(id);
}
