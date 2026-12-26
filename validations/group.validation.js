const Joi = require('joi');

const createSchema = Joi.object({
  program_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  curator_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).default(null),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
  start_year: Joi.number().integer().min(1).max(9999).strict().required(),
  language: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  program_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  curator_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).optional(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
  start_year: Joi.number().integer().min(1).max(9999).strict().optional(),
  language: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
