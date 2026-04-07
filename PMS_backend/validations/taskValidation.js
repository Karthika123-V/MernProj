const Joi = require('joi');

const objectId = Joi.string().trim().pattern(/^[0-9a-fA-F]{24}$/);

const taskCreateSchema = Joi.object({
  title: Joi.string().trim().min(2).max(200).required(),
  userId: objectId.required(),
  projectId: objectId.required(),
  status: Joi.string().valid('pending', 'in-progress', 'completed').default('pending'),
  deadline: Joi.date().iso().required(),
});

const taskUpdateSchema = Joi.object({
  title: Joi.string().trim().min(2).max(200),
  userId: objectId,
  projectId: objectId,
  status: Joi.string().valid('pending', 'in-progress', 'completed'),
  deadline: Joi.date().iso(),
}).min(1);

module.exports = {
  taskCreateSchema,
  taskUpdateSchema,
};
