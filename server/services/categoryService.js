import pool from '../config/database.js';
import { generateUniqueSlug } from '../utils/slugify.js';

/**
 * Get all categories ordered by sort_order.
 */
export async function getAllCategories() {
  const [categories] = await pool.query(
    'SELECT * FROM categories ORDER BY sort_order ASC, name ASC'
  );

  // Count products per category
  if (categories.length > 0) {
    const [counts] = await pool.query(
      `SELECT category_id, COUNT(*) as product_count 
       FROM products 
       WHERE status = 'active'
       GROUP BY category_id`
    );

    for (const cat of categories) {
      const countRow = counts.find(c => c.category_id === cat.id);
      cat.product_count = countRow ? countRow.product_count : 0;
    }
  }

  return categories;
}

/**
 * Create a new category.
 */
export async function createCategory(data) {
  const slug = await generateUniqueSlug(pool, 'categories', data.name);

  const [result] = await pool.query(
    'INSERT INTO categories (name, slug, image_url, sort_order) VALUES (?, ?, ?, ?)',
    [data.name, slug, data.image_url || null, data.sort_order || 0]
  );

  const [category] = await pool.query('SELECT * FROM categories WHERE id = ?', [result.insertId]);
  return category[0];
}

/**
 * Update a category.
 */
export async function updateCategory(id, data) {
  const slug = await generateUniqueSlug(pool, 'categories', data.name, id);

  await pool.query(
    'UPDATE categories SET name = ?, slug = ?, image_url = ?, sort_order = ? WHERE id = ?',
    [data.name, slug, data.image_url || null, data.sort_order || 0, id]
  );

  const [category] = await pool.query('SELECT * FROM categories WHERE id = ?', [id]);
  return category[0];
}

/**
 * Delete a category.
 */
export async function deleteCategory(id) {
  await pool.query('DELETE FROM categories WHERE id = ?', [id]);
}
