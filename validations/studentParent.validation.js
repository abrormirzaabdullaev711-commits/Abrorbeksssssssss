const Joi = require('joi');

const createSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  parent_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  relation: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  parent_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  relation: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
