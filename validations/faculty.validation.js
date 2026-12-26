const Joi = require('joi');

const createSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).required(),
  dean_name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).allow(null).default(null),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).default(null),
  founded_year: Joi.number().integer().min(1).max(9999).strict().allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).optional(),
  dean_name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).allow(null).optional(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).optional(),
  founded_year: Joi.number().integer().min(1).max(9999).strict().allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
