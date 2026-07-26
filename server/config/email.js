import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send an email using the configured transporter.
 * @param {Object} options - { to, subject, html, attachments? }
 * @returns {Promise<Object>} Nodemailer send result
 */
export async function sendMail({ to, subject, html, attachments = [] }) {
  const mailOptions = {
    from: process.env.EMAIL_FROM || `"NS Gift Hub" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    attachments,
  };

  return transporter.sendMail(mailOptions);
}

/**
 * Verify the SMTP connection is working.
 */
export async function verifyConnection() {
  try {
    await transporter.verify();
    console.log('📧 Email transporter connected successfully');
    return true;
  } catch (error) {
    console.warn('⚠️  Email transporter not configured:', error.message);
    return false;
  }
}

export default transporter;
