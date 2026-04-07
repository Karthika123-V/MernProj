const mongoose = require('mongoose');
const AppError = require('../utils/AppError');

const validateObjectId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return next(new AppError('Invalid resource id', 400));
  }

  return next();
};

module.exports = validateObjectId;
