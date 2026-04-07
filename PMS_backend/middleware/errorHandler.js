const AppError = require('../utils/AppError');

const mapMongooseError = (error) => {
  if (error.name === 'ValidationError') {
    return new AppError('Validation failed', 400, {
      fields: Object.values(error.errors).map((item) => ({
        field: item.path,
        message: item.message,
      })),
    });
  }

  if (error.name === 'CastError') {
    return new AppError(`Invalid ${error.path}: ${error.value}`, 400);
  }

  if (error.code === 11000) {
    const duplicateField = Object.keys(error.keyPattern || {})[0] || 'field';
    return new AppError(`${duplicateField} already exists`, 409);
  }

  return error;
};

const errorHandler = (error, req, res, next) => {
  const normalized = mapMongooseError(error);
  const statusCode = normalized.statusCode || 500;

  const payload = {
    success: false,
    message: normalized.message || 'Internal server error',
  };

  if (normalized.details) {
    payload.errors = normalized.details;
  }

  if (process.env.NODE_ENV !== 'production' && !normalized.isOperational) {
    payload.stack = normalized.stack;
  }

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;
