const nodemailer = require('nodemailer');
const config = require('../config/config');
const logger = require('../config/logger');

const transporter = config.email.user && config.email.pass
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.email.user,
        pass: config.email.pass
      }
    })
  : null;

const sendEmail = async ({ to, subject, html, text }) => {
  if (!transporter) {
    logger.warn('Email transporter not configured. Skipping email send.');
    return { skipped: true };
  }

  try {
    return await transporter.sendMail({
      from: config.email.user,
      to,
      subject,
      html,
      text
    });
  } catch (error) {
    logger.error('Email send failed: %s', error.message);
    return {
      skipped: true,
      reason: error.message
    };
  }
};

module.exports = { sendEmail };
