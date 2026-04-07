const Joi = require('joi');

const userCreateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  role: Joi.string().valid('admin', 'user').default('user'),
});

const userUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100),
  role: Joi.string().valid('admin', 'user'),
}).min(1);

module.exports = {
  userCreateSchema,
  userUpdateSchema,
};
