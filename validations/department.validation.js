const Joi = require('joi');

const createSchema = Joi.object({
  faculty_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).required(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  faculty_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).optional(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
