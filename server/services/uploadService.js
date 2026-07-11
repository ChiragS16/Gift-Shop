import { uploadToCloudinary, deleteFromCloudinary } from '../middleware/upload.js';

/**
 * Upload a single image to Cloudinary.
 * @param {Buffer} buffer - File buffer
 * @param {string} folder - Cloudinary folder
 * @returns {Promise<{url: string, public_id: string}>}
 */
export async function uploadImage(buffer, folder = 'ns-gift-hub/products') {
  return uploadToCloudinary(buffer, folder);
}

/**
 * Upload multiple images to Cloudinary.
 * @param {Array<Buffer>} buffers - Array of file buffers
 * @param {string} folder - Cloudinary folder
 * @returns {Promise<Array<{url: string, public_id: string}>>}
 */
export async function uploadImages(buffers, folder = 'ns-gift-hub/products') {
  const uploads = buffers.map(buffer => uploadToCloudinary(buffer, folder));
  return Promise.all(uploads);
}

/**
 * Delete an image from Cloudinary.
 * @param {string} publicId - Cloudinary public ID
 */
export async function deleteImage(publicId) {
  return deleteFromCloudinary(publicId);
}
