-- NS Gift Hub - Checkout System Migration
-- Migration 002: Guest Checkout, Payment, Emails, Temp Uploads, Archive

-- ─── Extend orders table ────────────────────────────────────────

-- Order number (human-readable, generated after insert)
ALTER TABLE orders ADD COLUMN order_number VARCHAR(20) DEFAULT NULL AFTER id;
ALTER TABLE orders ADD UNIQUE INDEX idx_orders_order_number (order_number);

-- Additional customer fields
ALTER TABLE orders ADD COLUMN customer_phone_alt VARCHAR(20) DEFAULT NULL AFTER customer_phone;

-- Extended address fields
ALTER TABLE orders ADD COLUMN address_line_1 VARCHAR(500) DEFAULT NULL AFTER shipping_address;
ALTER TABLE orders ADD COLUMN address_line_2 VARCHAR(500) DEFAULT NULL AFTER address_line_1;
ALTER TABLE orders ADD COLUMN state VARCHAR(100) DEFAULT NULL AFTER city;
ALTER TABLE orders ADD COLUMN country VARCHAR(100) DEFAULT 'India' AFTER postal_code;

-- Payment tracking
ALTER TABLE orders ADD COLUMN payment_status ENUM('unpaid', 'paid', 'failed', 'refunded') DEFAULT 'unpaid' AFTER status;
ALTER TABLE orders ADD COLUMN razorpay_order_id VARCHAR(255) DEFAULT NULL AFTER payment_status;
ALTER TABLE orders ADD COLUMN razorpay_payment_id VARCHAR(255) DEFAULT NULL AFTER razorpay_order_id;
ALTER TABLE orders ADD COLUMN razorpay_signature VARCHAR(500) DEFAULT NULL AFTER razorpay_payment_id;

-- Email tracking
ALTER TABLE orders ADD COLUMN vendor_email_status ENUM('pending', 'sent', 'failed') DEFAULT 'pending' AFTER razorpay_signature;
ALTER TABLE orders ADD COLUMN customer_email_status ENUM('pending', 'sent', 'failed', 'skipped') DEFAULT 'pending' AFTER vendor_email_status;

-- Archive support
ALTER TABLE orders ADD COLUMN is_archived TINYINT(1) DEFAULT 0 AFTER customer_email_status;
ALTER TABLE orders ADD INDEX idx_orders_archived (is_archived);
ALTER TABLE orders ADD INDEX idx_orders_payment_status (payment_status);

-- Expand status ENUM to include production workflow
ALTER TABLE orders MODIFY COLUMN status ENUM(
  'pending', 'confirmed', 'in_production', 'ready',
  'shipped', 'delivered', 'cancelled'
) DEFAULT 'pending';

-- ─── Temporary uploads table ────────────────────────────────────

CREATE TABLE IF NOT EXISTS temp_uploads (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT DEFAULT NULL,
  upload_token VARCHAR(64) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP DEFAULT (CURRENT_TIMESTAMP + INTERVAL 7 DAY),
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  INDEX idx_temp_uploads_token (upload_token),
  INDEX idx_temp_uploads_order (order_id),
  INDEX idx_temp_uploads_expires (expires_at)
) ENGINE=InnoDB;
