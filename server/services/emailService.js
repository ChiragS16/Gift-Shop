import fs from 'fs/promises';
import { sendMail } from '../config/email.js';
import * as tempUploadService from './tempUploadService.js';
import dotenv from 'dotenv';

dotenv.config();

const APP_NAME = process.env.APP_NAME || 'NS Gift Hub';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'support@nsgifthub.com';
const SUPPORT_PHONE = process.env.SUPPORT_PHONE || '+91-XXXXXXXXXX';

/**
 * Format price for display in emails.
 */
function formatPrice(price) {
  return `₹${Number(price).toLocaleString('en-IN')}`;
}

/**
 * Format a date for display.
 */
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

// ── Vendor Email ──────────────────────────────────────────────────

/**
 * Generate professional HTML email for the vendor.
 */
function generateVendorEmailHtml(order) {
  const itemsHtml = order.items.map(item => {
    const optionsHtml = item.selected_options?.length
      ? item.selected_options.map(opt => {
          const value = opt.value_label || opt.custom_value || '—';
          const modifier = opt.price_modifier > 0 ? ` (+${formatPrice(opt.price_modifier)})` : '';
          return `<tr style="border-bottom:1px solid #f0ecf5;">
            <td style="padding:6px 12px;color:#7A6F9A;font-size:13px;">${opt.option_name}</td>
            <td style="padding:6px 12px;color:#1A1033;font-size:13px;">${value}${modifier}</td>
          </tr>`;
        }).join('')
      : '';

    return `
      <div style="background:#FAFAFE;border:1px solid #E8E4EE;border-radius:12px;padding:16px;margin-bottom:12px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="font-weight:700;color:#1A1033;font-size:15px;padding-bottom:4px;">${item.product_name}</td>
            <td align="right" style="font-weight:700;color:#1A1033;font-size:15px;">${formatPrice(item.total_price)}</td>
          </tr>
          <tr>
            <td style="color:#7A6F9A;font-size:13px;">Qty: ${item.quantity} × ${formatPrice(item.unit_price)}</td>
            <td></td>
          </tr>
        </table>
        ${optionsHtml ? `
          <div style="margin-top:10px;border-top:1px solid #E8E4EE;padding-top:10px;">
            <div style="font-weight:600;color:#9667E0;font-size:12px;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:6px;">Customization</div>
            <table width="100%" cellpadding="0" cellspacing="0">${optionsHtml}</table>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  const addressParts = [
    order.address_line_1 || order.shipping_address,
    order.address_line_2,
    order.city,
    order.state,
    order.postal_code,
    order.country,
  ].filter(Boolean);

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#F6F4F9;font-family:'Inter','Segoe UI',Tahoma,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:20px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#1A1033,#4A3F6B);border-radius:16px 16px 0 0;padding:28px 24px;text-align:center;">
      <h1 style="margin:0;color:#fff;font-size:22px;font-weight:700;">🎁 New Order Received</h1>
      <p style="margin:8px 0 0;color:#C1A6F0;font-size:14px;">Order ${order.order_number} • ${formatDate(order.created_at)}</p>
    </div>

    <!-- Body -->
    <div style="background:#fff;padding:24px;border:1px solid #E8E4EE;border-top:none;">

      <!-- Customer Details -->
      <div style="margin-bottom:24px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;border-bottom:2px solid #F6F4F9;padding-bottom:8px;">👤 Customer Details</h2>
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
          <tr><td style="padding:4px 0;color:#7A6F9A;width:120px;">Name</td><td style="color:#1A1033;font-weight:600;">${order.customer_name}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Phone</td><td style="color:#1A1033;">${order.customer_phone}${order.customer_phone_alt ? ` / ${order.customer_phone_alt}` : ''}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Email</td><td style="color:#1A1033;">${order.customer_email || '—'}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;vertical-align:top;">Address</td><td style="color:#1A1033;">${addressParts.join(', ')}</td></tr>
        </table>
      </div>

      <!-- Order Info -->
      <div style="margin-bottom:24px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;border-bottom:2px solid #F6F4F9;padding-bottom:8px;">📦 Order Details</h2>
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
          <tr><td style="padding:4px 0;color:#7A6F9A;width:120px;">Order Number</td><td style="color:#1A1033;font-weight:700;">${order.order_number}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Payment</td><td><span style="background:#DCFCE7;color:#166534;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:600;">${order.payment_status?.toUpperCase()}</span></td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Date</td><td style="color:#1A1033;">${formatDate(order.created_at)}</td></tr>
        </table>
      </div>

      <!-- Products -->
      <div style="margin-bottom:24px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;border-bottom:2px solid #F6F4F9;padding-bottom:8px;">🛍️ Products</h2>
        ${itemsHtml}
      </div>

      ${order.notes ? `
      <!-- Customer Notes -->
      <div style="margin-bottom:24px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;border-bottom:2px solid #F6F4F9;padding-bottom:8px;">📝 Customer Notes</h2>
        <div style="background:#FFF7ED;border:1px solid #FED7AA;border-radius:8px;padding:12px;color:#92400E;font-size:14px;line-height:1.5;">
          ${order.notes}
        </div>
      </div>
      ` : ''}

      <!-- Payment Summary -->
      <div style="background:#F6F4F9;border-radius:12px;padding:16px;margin-bottom:8px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;">💰 Payment Summary</h2>
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
          <tr><td style="padding:4px 0;color:#7A6F9A;">Subtotal</td><td align="right" style="color:#1A1033;">${formatPrice(order.subtotal)}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Shipping</td><td align="right" style="color:#1A1033;">${order.shipping_fee > 0 ? formatPrice(order.shipping_fee) : 'Free'}</td></tr>
          ${order.discount > 0 ? `<tr><td style="padding:4px 0;color:#7A6F9A;">Discount</td><td align="right" style="color:#DC2626;">-${formatPrice(order.discount)}</td></tr>` : ''}
          <tr><td colspan="2" style="border-top:2px solid #E8E4EE;padding-top:8px;"></td></tr>
          <tr><td style="padding:4px 0;color:#1A1033;font-weight:700;font-size:16px;">Grand Total</td><td align="right" style="color:#1A1033;font-weight:700;font-size:16px;">${formatPrice(order.total)}</td></tr>
        </table>
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#1A1033;border-radius:0 0 16px 16px;padding:16px 24px;text-align:center;">
      <p style="margin:0;color:#C1A6F0;font-size:12px;">${APP_NAME} • Order Management System</p>
    </div>

  </div>
</body>
</html>`;
}

// ── Customer Email ────────────────────────────────────────────────

/**
 * Generate confirmation HTML email for the customer.
 */
function generateCustomerEmailHtml(order) {
  const itemsHtml = order.items.map(item => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #F6F4F9;color:#1A1033;font-size:14px;">${item.product_name}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #F6F4F9;color:#7A6F9A;font-size:14px;text-align:center;">${item.quantity}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #F6F4F9;color:#1A1033;font-size:14px;text-align:right;font-weight:600;">${formatPrice(item.total_price)}</td>
    </tr>
  `).join('');

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#F6F4F9;font-family:'Inter','Segoe UI',Tahoma,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:20px;">

    <!-- Header -->
    <div style="background:linear-gradient(135deg,#9667E0,#8090F1);border-radius:16px 16px 0 0;padding:32px 24px;text-align:center;">
      <div style="font-size:48px;margin-bottom:8px;">🎉</div>
      <h1 style="margin:0;color:#fff;font-size:24px;font-weight:700;">Thank You for Your Order!</h1>
      <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:14px;">Your personalized gift is being prepared with love.</p>
    </div>

    <!-- Body -->
    <div style="background:#fff;padding:24px;border:1px solid #E8E4EE;border-top:none;">

      <!-- Order Confirmation -->
      <div style="text-align:center;margin-bottom:24px;padding:16px;background:#F0FDF4;border-radius:12px;border:1px solid #BBF7D0;">
        <div style="color:#166534;font-size:14px;font-weight:600;margin-bottom:4px;">✅ Payment Successful</div>
        <div style="color:#1A1033;font-size:20px;font-weight:700;margin-top:4px;">Order ${order.order_number}</div>
      </div>

      <!-- Items -->
      <div style="margin-bottom:24px;">
        <h2 style="font-size:14px;color:#9667E0;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 12px;">Your Items</h2>
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr style="background:#F6F4F9;">
            <th style="padding:8px 12px;text-align:left;font-size:12px;color:#7A6F9A;font-weight:600;">Product</th>
            <th style="padding:8px 12px;text-align:center;font-size:12px;color:#7A6F9A;font-weight:600;">Qty</th>
            <th style="padding:8px 12px;text-align:right;font-size:12px;color:#7A6F9A;font-weight:600;">Total</th>
          </tr>
          ${itemsHtml}
        </table>
      </div>

      <!-- Payment Summary -->
      <div style="background:#F6F4F9;border-radius:12px;padding:16px;margin-bottom:24px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">
          <tr><td style="padding:4px 0;color:#7A6F9A;">Subtotal</td><td align="right" style="color:#1A1033;">${formatPrice(order.subtotal)}</td></tr>
          <tr><td style="padding:4px 0;color:#7A6F9A;">Shipping</td><td align="right" style="color:#1A1033;">${order.shipping_fee > 0 ? formatPrice(order.shipping_fee) : 'Free'}</td></tr>
          <tr><td colspan="2" style="border-top:2px solid #E8E4EE;padding-top:8px;"></td></tr>
          <tr><td style="padding:4px 0;color:#1A1033;font-weight:700;font-size:16px;">Total Paid</td><td align="right" style="color:#1A1033;font-weight:700;font-size:16px;">${formatPrice(order.total)}</td></tr>
        </table>
      </div>

      <!-- Delivery Info -->
      <div style="background:#EFF6FF;border:1px solid #BFDBFE;border-radius:12px;padding:16px;margin-bottom:24px;text-align:center;">
        <div style="font-size:14px;color:#1E40AF;font-weight:600;">🚚 Estimated Delivery</div>
        <div style="font-size:13px;color:#3B82F6;margin-top:4px;">5-7 Business Days</div>
      </div>

      <!-- Support -->
      <div style="text-align:center;padding:16px;border-top:1px solid #F6F4F9;">
        <p style="color:#7A6F9A;font-size:13px;margin:0 0 4px;">Need help? Contact us at:</p>
        <p style="margin:0;">
          <a href="mailto:${SUPPORT_EMAIL}" style="color:#9667E0;text-decoration:none;font-size:13px;">${SUPPORT_EMAIL}</a>
          <span style="color:#D8CAF0;margin:0 8px;">|</span>
          <span style="color:#1A1033;font-size:13px;">${SUPPORT_PHONE}</span>
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="background:#1A1033;border-radius:0 0 16px 16px;padding:16px 24px;text-align:center;">
      <p style="margin:0;color:#C1A6F0;font-size:12px;">Thank you for choosing ${APP_NAME} 💜</p>
    </div>

  </div>
</body>
</html>`;
}

// ── Email Senders ─────────────────────────────────────────────────

/**
 * Send the vendor notification email with file attachments.
 * @param {Object} order - Full order object with items and options
 * @returns {Promise<boolean>} Success status
 */
export async function sendVendorOrderEmail(order) {
  try {
    // Get temp uploads for attachments
    const uploads = await tempUploadService.getUploadsByOrderId(order.id);
    const attachments = [];

    for (const upload of uploads) {
      try {
        const fileBuffer = await fs.readFile(upload.file_path);
        attachments.push({
          filename: upload.original_name,
          content: fileBuffer,
          contentType: upload.mime_type,
        });
      } catch (err) {
        console.warn(`⚠️  Could not attach file ${upload.original_name}:`, err.message);
      }
    }

    const html = generateVendorEmailHtml(order);

    await sendMail({
      to: process.env.VENDOR_EMAIL,
      subject: `New Order Received - ${order.order_number}`,
      html,
      attachments,
    });

    console.log(`📧 Vendor email sent for order ${order.order_number}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to send vendor email for order ${order.order_number}:`, error.message);
    return false;
  }
}

/**
 * Send the customer confirmation email (no attachments).
 * @param {Object} order - Full order object
 * @returns {Promise<boolean>} Success status
 */
export async function sendCustomerConfirmationEmail(order) {
  if (!order.customer_email) return false;

  try {
    const html = generateCustomerEmailHtml(order);

    await sendMail({
      to: order.customer_email,
      subject: `Order Confirmed - ${order.order_number} | ${APP_NAME}`,
      html,
    });

    console.log(`📧 Customer email sent to ${order.customer_email} for order ${order.order_number}`);
    return true;
  } catch (error) {
    console.error(`❌ Failed to send customer email for order ${order.order_number}:`, error.message);
    return false;
  }
}
