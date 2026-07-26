import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/errorHandler.js';
import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import orderRoutes from './routes/orders.js';
import uploadRoutes from './routes/upload.js';
import checkoutRoutes from './routes/checkout.js';
import customerUploadRoutes from './routes/customerUpload.js';
import { initCleanupCron } from './services/cleanupService.js';
import { verifyConnection } from './config/email.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ───────────────────────────────────────────────────

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ── Routes ──────────────────────────────────────────────────────

app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/api/customer-upload', customerUploadRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'NS Gift Hub API is running', timestamp: new Date().toISOString() });
});

// ── Error Handler (must be last) ────────────────────────────────

app.use(errorHandler);

// ── Start Server ────────────────────────────────────────────────

const server = app.listen(PORT, async () => {
  console.log(`\n🎁 NS Gift Hub API running on http://localhost:${PORT}`);
  console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
  console.log(`📂 Categories API: http://localhost:${PORT}/api/categories`);
  console.log(`🛒 Orders API: http://localhost:${PORT}/api/orders`);
  console.log(`📸 Upload API: http://localhost:${PORT}/api/upload`);
  console.log(`💳 Checkout API: http://localhost:${PORT}/api/checkout`);
  console.log(`📎 Customer Upload API: http://localhost:${PORT}/api/customer-upload\n`);

  // Initialize scheduled cleanup cron job
  initCleanupCron();

  // Verify email connection (non-blocking)
  await verifyConnection();
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM received. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT received. Shutting down gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
