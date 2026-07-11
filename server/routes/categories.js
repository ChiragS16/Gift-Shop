import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validate } from '../middleware/validate.js';
import * as categoryService from '../services/categoryService.js';

const router = Router();

// ── Validation Schemas ──────────────────────────────────────────

const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required'),
  image_url: z.string().optional().nullable(),
  sort_order: z.number().default(0),
});

// ── Routes ──────────────────────────────────────────────────────

// GET /api/categories
router.get('/', asyncHandler(async (req, res) => {
  const categories = await categoryService.getAllCategories();
  res.json({ success: true, data: categories });
}));

// POST /api/categories
router.post('/', validate(categorySchema), asyncHandler(async (req, res) => {
  const category = await categoryService.createCategory(req.body);
  res.status(201).json({ success: true, data: category });
}));

// PUT /api/categories/:id
router.put('/:id', validate(categorySchema), asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const category = await categoryService.updateCategory(id, req.body);

  if (!category) {
    return res.status(404).json({ success: false, error: 'Category not found' });
  }

  res.json({ success: true, data: category });
}));

// DELETE /api/categories/:id
router.delete('/:id', asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  await categoryService.deleteCategory(id);
  res.json({ success: true, message: 'Category deleted' });
}));

export default router;
