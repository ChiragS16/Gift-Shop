import multer from 'multer';
import crypto from 'crypto';
import path from 'path';

/**
 * Customer upload multer configuration.
 * - Memory storage (we write to disk manually with secure names)
 * - Allows images + PDFs
 * - Max 10MB per file
 */

const ALLOWED_MIMES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
];

const BLOCKED_EXTENSIONS = [
  '.exe', '.bat', '.cmd', '.sh', '.ps1', '.msi',
  '.dll', '.com', '.vbs', '.js', '.jar', '.py',
];

const fileFilter = (req, file, cb) => {
  // Check MIME type
  if (!ALLOWED_MIMES.includes(file.mimetype)) {
    return cb(new Error('Invalid file type. Allowed: JPEG, PNG, WebP, GIF, PDF.'), false);
  }

  // Check extension
  const ext = path.extname(file.originalname).toLowerCase();
  if (BLOCKED_EXTENSIONS.includes(ext)) {
    return cb(new Error('Executable files are not allowed.'), false);
  }

  // Prevent path traversal in filename
  const sanitizedName = path.basename(file.originalname);
  if (sanitizedName !== file.originalname || file.originalname.includes('..')) {
    return cb(new Error('Invalid filename.'), false);
  }

  cb(null, true);
};

export const customerUpload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
    files: 5, // Max 5 files per request
  },
});
