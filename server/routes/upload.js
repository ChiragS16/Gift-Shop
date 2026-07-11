import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import { upload } from '../middleware/upload.js';
import * as uploadService from '../services/uploadService.js';

const router = Router();

// POST /api/upload/image - Upload single image
router.post('/image', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No image file provided' });
  }

  const folder = req.body.folder || 'ns-gift-hub/products';
  const result = await uploadService.uploadImage(req.file.buffer, folder);

  res.json({
    success: true,
    data: {
      url: result.url,
      public_id: result.public_id,
    },
  });
}));

// POST /api/upload/images - Upload multiple images
router.post('/images', upload.array('images', 10), asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, error: 'No image files provided' });
  }

  const folder = req.body.folder || 'ns-gift-hub/products';
  const buffers = req.files.map(f => f.buffer);
  const results = await uploadService.uploadImages(buffers, folder);

  res.json({
    success: true,
    data: results.map(r => ({
      url: r.url,
      public_id: r.public_id,
    })),
  });
}));

export default router;
