import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler.js';
import { customerUpload } from '../middleware/customerUpload.js';
import * as tempUploadService from '../services/tempUploadService.js';

const router = Router();

/**
 * POST /api/customer-upload
 * Upload a customer customization file to temporary storage.
 * 
 * Accepts: multipart/form-data with field 'file'
 * Optional: 'upload_token' in body (reuse existing session)
 * 
 * Returns: { upload_token, file_id, original_name }
 */
router.post('/', customerUpload.single('file'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      error: 'No file provided',
    });
  }

  // Use existing token or generate a new one
  const uploadToken = req.body.upload_token || tempUploadService.generateUploadToken();

  // Save file to temp storage
  const upload = await tempUploadService.saveTempFile(req.file, uploadToken);

  res.json({
    success: true,
    data: {
      upload_token: upload.upload_token,
      file_id: upload.id,
      original_name: upload.original_name,
      mime_type: upload.mime_type,
      file_size: upload.file_size,
    },
  });
}));

/**
 * POST /api/customer-upload/multiple
 * Upload multiple customer files at once.
 */
router.post('/multiple', customerUpload.array('files', 5), asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({
      success: false,
      error: 'No files provided',
    });
  }

  const uploadToken = req.body.upload_token || tempUploadService.generateUploadToken();
  const results = [];

  for (const file of req.files) {
    const upload = await tempUploadService.saveTempFile(file, uploadToken);
    results.push({
      file_id: upload.id,
      original_name: upload.original_name,
      mime_type: upload.mime_type,
      file_size: upload.file_size,
    });
  }

  res.json({
    success: true,
    data: {
      upload_token: uploadToken,
      files: results,
    },
  });
}));

export default router;
