const Joi = require('joi');

const createSchema = Joi.object({
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().required(),
  workplace: Joi.string().trim().pattern(/^[^\0]*$/).max(120).allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().optional(),
  workplace: Joi.string().trim().pattern(/^[^\0]*$/).max(120).allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
