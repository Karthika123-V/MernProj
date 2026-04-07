const Joi = require('joi');

const objectId = Joi.string().trim().pattern(/^[0-9a-fA-F]{24}$/);

const projectCreateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required(),
  description: Joi.string().trim().max(1000).allow('').default(''),
  assignedUsers: Joi.array().items(objectId).unique().default([]),
  status: Joi.string().valid('active', 'on-hold', 'completed').default('active'),
});

const projectUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200),
  description: Joi.string().trim().max(1000).allow(''),
  assignedUsers: Joi.array().items(objectId).unique(),
  status: Joi.string().valid('active', 'on-hold', 'completed'),
}).min(1);

module.exports = {
  projectCreateSchema,
  projectUpdateSchema,
};
