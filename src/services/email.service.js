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

  return transporter.sendMail({
    from: config.email.user,
    to,
    subject,
    html,
    text
  });
};

module.exports = { sendEmail };
