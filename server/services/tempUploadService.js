import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import pool from '../config/database.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = path.resolve(__dirname, '..', 'tmp-uploads');

// Ensure upload directory exists
async function ensureUploadDir() {
  try {
    await fs.access(UPLOAD_DIR);
  } catch {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  }
}

/**
 * Generate a secure random filename preserving the original extension.
 * @param {string} originalName
 * @returns {string} Secure filename
 */
function generateSecureFilename(originalName) {
  const ext = path.extname(originalName).toLowerCase();
  const randomName = crypto.randomBytes(16).toString('hex');
  return `${randomName}${ext}`;
}

/**
 * Generate a new upload token for a customer session.
 * @returns {string} 32-byte hex token
 */
export function generateUploadToken() {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Save a file to temporary storage and record in database.
 * @param {Object} file - Multer file object
 * @param {string} uploadToken - Session token grouping uploads
 * @returns {Promise<Object>} Upload record
 */
export async function saveTempFile(file, uploadToken) {
  await ensureUploadDir();

  const storedName = generateSecureFilename(file.originalname);
  const filePath = path.join(UPLOAD_DIR, storedName);

  // Write file to disk
  await fs.writeFile(filePath, file.buffer);

  // Insert record into database
  const [result] = await pool.query(
    `INSERT INTO temp_uploads (upload_token, original_name, stored_name, file_path, mime_type, file_size, expires_at)
     VALUES (?, ?, ?, ?, ?, ?, DATE_ADD(NOW(), INTERVAL 7 DAY))`,
    [
      uploadToken,
      file.originalname,
      storedName,
      filePath,
      file.mimetype,
      file.size,
    ]
  );

  return {
    id: result.insertId,
    upload_token: uploadToken,
    original_name: file.originalname,
    stored_name: storedName,
    mime_type: file.mimetype,
    file_size: file.size,
  };
}

/**
 * Get all uploads associated with an upload token.
 * @param {string} token
 * @returns {Promise<Array>}
 */
export async function getUploadsByToken(token) {
  const [rows] = await pool.query(
    'SELECT * FROM temp_uploads WHERE upload_token = ? ORDER BY created_at ASC',
    [token]
  );
  return rows;
}

/**
 * Link all uploads with a given token to an order.
 * @param {string} uploadToken
 * @param {number} orderId
 */
export async function linkUploadsToOrder(uploadToken, orderId) {
  if (!uploadToken) return;
  await pool.query(
    'UPDATE temp_uploads SET order_id = ? WHERE upload_token = ?',
    [orderId, uploadToken]
  );
}

/**
 * Get all uploads for an order (for email attachments).
 * @param {number} orderId
 * @returns {Promise<Array>}
 */
export async function getUploadsByOrderId(orderId) {
  const [rows] = await pool.query(
    'SELECT * FROM temp_uploads WHERE order_id = ? ORDER BY created_at ASC',
    [orderId]
  );
  return rows;
}

/**
 * Delete all temp uploads for an order (files + DB records).
 * @param {number} orderId
 */
export async function deleteUploadsByOrderId(orderId) {
  const uploads = await getUploadsByOrderId(orderId);

  // Delete physical files
  for (const upload of uploads) {
    try {
      await fs.unlink(upload.file_path);
    } catch (err) {
      // File may already be deleted; log and continue
      console.warn(`⚠️  Could not delete file: ${upload.file_path}`, err.message);
    }
  }

  // Delete DB records
  await pool.query('DELETE FROM temp_uploads WHERE order_id = ?', [orderId]);
}

/**
 * Delete expired uploads (older than 7 days).
 * Used by the cleanup cron job.
 * @returns {Promise<{filesDeleted: number, recordsDeleted: number}>}
 */
export async function cleanupExpiredUploads() {
  const [expired] = await pool.query(
    'SELECT * FROM temp_uploads WHERE expires_at <= NOW()'
  );

  let filesDeleted = 0;
  for (const upload of expired) {
    try {
      await fs.unlink(upload.file_path);
      filesDeleted++;
    } catch (err) {
      // File may already be gone
      console.warn(`⚠️  Cleanup: Could not delete ${upload.stored_name}:`, err.message);
    }
  }

  const [result] = await pool.query(
    'DELETE FROM temp_uploads WHERE expires_at <= NOW()'
  );

  return {
    filesDeleted,
    recordsDeleted: result.affectedRows,
  };
}

/**
 * Get the upload directory path.
 */
export function getUploadDir() {
  return UPLOAD_DIR;
}
