const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError, DatabaseError, ValidationErrorItem } = require('sequelize');
const logger = require('../config/logger');

const notFoundMiddleware = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
};

const errorMiddleware = (err, req, res, next) => {
  logger.error(err);

  if (err instanceof ValidationError) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.errors.map((item) => item.message)
    });
  }

  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({
      success: false,
      message: 'Duplicate record found',
      errors: err.errors.map((item) => item.message)
    });
  }

  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({
      success: false,
      message: 'Invalid reference provided',
      errors: [err.message]
    });
  }

  if (err instanceof DatabaseError) {
    return res.status(500).json({
      success: false,
      message: 'Database error',
      errors: [err.message]
    });
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
      errors: [err.message]
    });
  }

  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({
      success: false,
      message: 'File too large',
      errors: [err.message]
    });
  }

  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    errors: err.errors || []
  });
};

module.exports = { notFoundMiddleware, errorMiddleware };
