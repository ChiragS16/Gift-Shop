import pool from '../config/database.js';
import { generateUniqueSlug } from '../utils/slugify.js';

/**
 * Get all active products with their category, images, and options.
 */
export async function getAllProducts(filters = {}) {
  let query = `
    SELECT 
      p.*,
      c.name AS category_name,
      c.slug AS category_slug
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE 1=1
  `;
  const params = [];

  if (filters.status) {
    query += ' AND p.status = ?';
    params.push(filters.status);
  } else {
    query += ' AND p.status != ?';
    params.push('archived');
  }

  if (filters.category_id) {
    query += ' AND p.category_id = ?';
    params.push(filters.category_id);
  }

  if (filters.search) {
    query += ' AND (p.name LIKE ? OR p.description LIKE ?)';
    params.push(`%${filters.search}%`, `%${filters.search}%`);
  }

  if (filters.is_featured) {
    query += ' AND p.is_featured = 1';
  }

  query += ' ORDER BY p.created_at DESC';

  const [products] = await pool.query(query, params);

  // Fetch images for all products in one query
  if (products.length > 0) {
    const productIds = products.map(p => p.id);
    const [images] = await pool.query(
      'SELECT * FROM product_images WHERE product_id IN (?) ORDER BY sort_order ASC',
      [productIds]
    );

    // Attach images to their products
    for (const product of products) {
      product.images = images.filter(img => img.product_id === product.id);
    }
  }

  return products;
}

/**
 * Get a single product by slug with full option tree.
 */
export async function getProductBySlug(slug) {
  const [products] = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.slug = ? AND p.status != 'archived'`,
    [slug]
  );

  if (products.length === 0) return null;

  const product = products[0];

  // Fetch images
  const [images] = await pool.query(
    'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
    [product.id]
  );
  product.images = images;

  // Fetch options with their values
  const [options] = await pool.query(
    'SELECT * FROM product_options WHERE product_id = ? AND is_active = 1 ORDER BY sort_order ASC',
    [product.id]
  );

  if (options.length > 0) {
    const optionIds = options.map(o => o.id);
    const [values] = await pool.query(
      'SELECT * FROM product_option_values WHERE option_id IN (?) AND is_active = 1 ORDER BY sort_order ASC',
      [optionIds]
    );

    for (const option of options) {
      option.values = values.filter(v => v.option_id === option.id);
    }
  }

  product.options = options;
  return product;
}

/**
 * Get a single product by ID with full option tree (for admin editing).
 */
export async function getProductById(id) {
  const [products] = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.id = ?`,
    [id]
  );

  if (products.length === 0) return null;

  const product = products[0];

  // Fetch images
  const [images] = await pool.query(
    'SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC',
    [product.id]
  );
  product.images = images;

  // Fetch ALL options (including inactive for admin)
  const [options] = await pool.query(
    'SELECT * FROM product_options WHERE product_id = ? ORDER BY sort_order ASC',
    [product.id]
  );

  if (options.length > 0) {
    const optionIds = options.map(o => o.id);
    const [values] = await pool.query(
      'SELECT * FROM product_option_values WHERE option_id IN (?) ORDER BY sort_order ASC',
      [optionIds]
    );

    for (const option of options) {
      option.values = values.filter(v => v.option_id === option.id);
    }
  }

  product.options = options;
  return product;
}

/**
 * Create a new product with images, options, and option values.
 * Uses transaction for atomicity.
 */
export async function createProduct(data) {
  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    const slug = await generateUniqueSlug(pool, 'products', data.name);

    // Insert product
    const [productResult] = await connection.query(
      `INSERT INTO products (category_id, name, slug, description, base_price, original_price, status, thumbnail, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.category_id || null,
        data.name,
        slug,
        data.description || null,
        data.base_price,
        data.original_price || null,
        data.status || 'draft',
        data.thumbnail || null,
        data.is_featured ? 1 : 0,
      ]
    );
    const productId = productResult.insertId;

    // Insert images
    if (data.images && data.images.length > 0) {
      const imageValues = data.images.map((img, idx) => [productId, img.image_url, idx]);
      await connection.query(
        'INSERT INTO product_images (product_id, image_url, sort_order) VALUES ?',
        [imageValues]
      );
    }

    // Insert options and their values
    if (data.options && data.options.length > 0) {
      for (let i = 0; i < data.options.length; i++) {
        const opt = data.options[i];

        const [optionResult] = await connection.query(
          `INSERT INTO product_options (product_id, option_name, display_name, input_type, required, sort_order, is_active, placeholder)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            productId,
            opt.option_name,
            opt.display_name,
            opt.input_type,
            opt.required ? 1 : 0,
            i,
            opt.is_active !== false ? 1 : 0,
            opt.placeholder || null,
          ]
        );
        const optionId = optionResult.insertId;

        // Insert option values (for choice-based types)
        if (opt.values && opt.values.length > 0) {
          const valueRows = opt.values.map((val, vIdx) => [
            optionId,
            val.value,
            val.label || val.value,
            val.price_modifier || 0,
            vIdx,
            val.is_active !== false ? 1 : 0,
          ]);
          await connection.query(
            'INSERT INTO product_option_values (option_id, value, label, price_modifier, sort_order, is_active) VALUES ?',
            [valueRows]
          );
        }
      }
    }

    await connection.commit();

    // Return the full product
    return getProductById(productId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Update an existing product with its images, options, and option values.
 * Uses a delete-and-reinsert strategy for options/values within a transaction.
 */
export async function updateProduct(id, data) {
  const connection = await pool.getConnection();
  await connection.beginTransaction();

  try {
    const slug = await generateUniqueSlug(pool, 'products', data.name, id);

    // Update product core fields
    await connection.query(
      `UPDATE products SET 
        category_id = ?, name = ?, slug = ?, description = ?,
        base_price = ?, original_price = ?, status = ?,
        thumbnail = ?, is_featured = ?, updated_at = NOW()
       WHERE id = ?`,
      [
        data.category_id || null,
        data.name,
        slug,
        data.description || null,
        data.base_price,
        data.original_price || null,
        data.status || 'draft',
        data.thumbnail || null,
        data.is_featured ? 1 : 0,
        id,
      ]
    );

    // Replace images (delete old, insert new)
    await connection.query('DELETE FROM product_images WHERE product_id = ?', [id]);
    if (data.images && data.images.length > 0) {
      const imageValues = data.images.map((img, idx) => [id, img.image_url, idx]);
      await connection.query(
        'INSERT INTO product_images (product_id, image_url, sort_order) VALUES ?',
        [imageValues]
      );
    }

    // Replace options (cascade deletes values too)
    await connection.query('DELETE FROM product_options WHERE product_id = ?', [id]);
    if (data.options && data.options.length > 0) {
      for (let i = 0; i < data.options.length; i++) {
        const opt = data.options[i];

        const [optionResult] = await connection.query(
          `INSERT INTO product_options (product_id, option_name, display_name, input_type, required, sort_order, is_active, placeholder)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            id,
            opt.option_name,
            opt.display_name,
            opt.input_type,
            opt.required ? 1 : 0,
            i,
            opt.is_active !== false ? 1 : 0,
            opt.placeholder || null,
          ]
        );
        const optionId = optionResult.insertId;

        if (opt.values && opt.values.length > 0) {
          const valueRows = opt.values.map((val, vIdx) => [
            optionId,
            val.value,
            val.label || val.value,
            val.price_modifier || 0,
            vIdx,
            val.is_active !== false ? 1 : 0,
          ]);
          await connection.query(
            'INSERT INTO product_option_values (option_id, value, label, price_modifier, sort_order, is_active) VALUES ?',
            [valueRows]
          );
        }
      }
    }

    await connection.commit();
    return getProductById(id);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Toggle product status (active/draft/archived).
 */
export async function updateProductStatus(id, status) {
  await pool.query(
    'UPDATE products SET status = ?, updated_at = NOW() WHERE id = ?',
    [status, id]
  );
  return getProductById(id);
}

/**
 * Soft-delete a product by setting status to archived.
 */
export async function deleteProduct(id) {
  await pool.query(
    "UPDATE products SET status = 'archived', updated_at = NOW() WHERE id = ?",
    [id]
  );
}
