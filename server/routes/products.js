import { Router } from 'express';
import { z } from 'zod';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validate } from '../middleware/validate.js';
import * as productService from '../services/productService.js';

const router = Router();

// ── Validation Schemas ──────────────────────────────────────────

const optionValueSchema = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
  price_modifier: z.number().default(0),
  is_active: z.boolean().default(true),
});

const optionSchema = z.object({
  option_name: z.string().min(1),
  display_name: z.string().min(1),
  input_type: z.enum(['dropdown', 'radio', 'checkbox', 'text', 'textarea', 'image_upload', 'date', 'number']),
  required: z.boolean().default(false),
  is_active: z.boolean().default(true),
  placeholder: z.string().optional().nullable(),
  values: z.array(optionValueSchema).default([]),
});

const createProductSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  category_id: z.number().nullable().optional(),
  description: z.string().optional().nullable(),
  base_price: z.number().min(0, 'Base price must be positive'),
  original_price: z.number().nullable().optional(),
  status: z.enum(['active', 'draft', 'archived']).default('draft'),
  thumbnail: z.string().optional().nullable(),
  is_featured: z.boolean().default(false),
  images: z.array(z.object({
    image_url: z.string().min(1),
  })).default([]),
  options: z.array(optionSchema).default([]),
});

const updateStatusSchema = z.object({
  status: z.enum(['active', 'draft', 'archived']),
});

// ── Routes ──────────────────────────────────────────────────────

// GET /api/products - List all products
router.get('/', asyncHandler(async (req, res) => {
  const filters = {
    status: req.query.status || undefined,
    category_id: req.query.category_id ? parseInt(req.query.category_id) : undefined,
    search: req.query.search || undefined,
    is_featured: req.query.featured === 'true' || undefined,
  };

  const products = await productService.getAllProducts(filters);
  res.json({ success: true, data: products });
}));

// GET /api/products/:slug - Get single product by slug
router.get('/:slug', asyncHandler(async (req, res) => {
  // Check if slug looks like a numeric ID (for admin edit)
  const isNumeric = /^\d+$/.test(req.params.slug);

  let product;
  if (isNumeric) {
    product = await productService.getProductById(parseInt(req.params.slug));
  } else {
    product = await productService.getProductBySlug(req.params.slug);
  }

  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  res.json({ success: true, data: product });
}));

// POST /api/products - Create product
router.post('/', validate(createProductSchema), asyncHandler(async (req, res) => {
  const product = await productService.createProduct(req.body);
  res.status(201).json({ success: true, data: product });
}));

// PUT /api/products/:id - Update product
router.put('/:id', validate(createProductSchema), asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const existing = await productService.getProductById(id);

  if (!existing) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  const product = await productService.updateProduct(id, req.body);
  res.json({ success: true, data: product });
}));

// PATCH /api/products/:id/status - Toggle status
router.patch('/:id/status', validate(updateStatusSchema), asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  const product = await productService.updateProductStatus(id, req.body.status);

  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }

  res.json({ success: true, data: product });
}));

// DELETE /api/products/:id - Soft delete
router.delete('/:id', asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id);
  await productService.deleteProduct(id);
  res.json({ success: true, message: 'Product archived' });
}));

export default router;
