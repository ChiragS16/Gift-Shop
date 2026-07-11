/**
 * Generate a URL-friendly slug from a string.
 * @param {string} text - The text to slugify
 * @returns {string} - URL-friendly slug
 */
export function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')    // Remove non-word chars (except hyphens)
    .replace(/\-\-+/g, '-')     // Replace multiple - with single -
    .replace(/^-+/, '')          // Trim - from start
    .replace(/-+$/, '');         // Trim - from end
}

/**
 * Generate a unique slug by appending a counter if needed.
 * @param {object} pool - MySQL pool
 * @param {string} table - Table name
 * @param {string} text - Original text
 * @param {number|null} excludeId - ID to exclude (for updates)
 * @returns {Promise<string>}
 */
export async function generateUniqueSlug(pool, table, text, excludeId = null) {
  const baseSlug = slugify(text);
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    let query = `SELECT id FROM ${table} WHERE slug = ?`;
    const params = [slug];

    if (excludeId) {
      query += ' AND id != ?';
      params.push(excludeId);
    }

    const [rows] = await pool.query(query, params);

    if (rows.length === 0) return slug;

    slug = `${baseSlug}-${counter}`;
    counter++;
  }
}
