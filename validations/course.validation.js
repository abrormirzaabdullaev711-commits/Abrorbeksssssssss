const Joi = require('joi');

const createSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  code: Joi.string().trim().pattern(/^[^\0]*$/).max(15).required(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(120).required(),
  credits: Joi.number().integer().positive().max(2147483647).strict().required(),
  description: Joi.string().trim().pattern(/^[^\0]*$/).max(100000).allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  code: Joi.string().trim().pattern(/^[^\0]*$/).max(15).optional(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(120).optional(),
  credits: Joi.number().integer().positive().max(2147483647).strict().optional(),
  description: Joi.string().trim().pattern(/^[^\0]*$/).max(100000).allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
