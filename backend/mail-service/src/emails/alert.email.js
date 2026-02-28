import nodemailer from "nodemailer";
import { env } from "../utils/env.js";
import logger from "../utils/logger.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.MAIL_USER,
    pass: env.MAIL_PASSWORD,
  },
});

export const sendWelcomeEmail = async (name, email) => {
  try {
    const mailOptions = {
      from: `"Auth Service" <${env.MAIL_USER}>`,
      to: email,
      subject: "🎉 Welcome to Our Platform",
      text: `Hello ${name},

Thank you for registering with us.

We are excited to have you onboard!

Regards,
Auth Team`,
      html: `
        <h2>Welcome ${name} 👋</h2>
        <p>Thank you for registering with us.</p>
        <p>We're excited to have you onboard!</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    logger.info(`Welcome email sent to ${email}`);
  } catch (error) {
    logger.error(`Failed to send welcome email: ${error.message}`);
  }
};

export const sendLoginAlertEmail = async (name, email) => {
  try {
    const mailOptions = {
      from: `"Auth Service" <${env.MAIL_USER}>`,
      to: email,
      subject: "🔐 New Login Detected",
      text: `Hello ${name},

We detected a new login to your account.

If this was you, no action is needed.
If not, please reset your password immediately.

Regards,
Security Team`,
      html: `
        <h3>New Login Detected 🔐</h3>
        <p>Hello <strong>${name}</strong>,</p>
        <p>We detected a new login to your account.</p>
        <p>If this wasn't you, please reset your password immediately.</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    logger.info(`Login alert email sent to ${email}`);
  } catch (error) {
    logger.error(`Failed to send login alert email: ${error.message}`);
  }
};