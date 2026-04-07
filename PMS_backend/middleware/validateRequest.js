const AppError = require('../utils/AppError');

const formatJoiErrors = (details = []) =>
  details.map((item) => ({
    field: item.path.join('.'),
    message: item.message,
  }));

const validateRequest = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    return next(
      new AppError('Validation failed', 400, {
        fields: formatJoiErrors(error.details),
      })
    );
  }

  req.body = value;
  return next();
};

module.exports = validateRequest;
