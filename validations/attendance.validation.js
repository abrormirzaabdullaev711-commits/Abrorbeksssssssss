const Joi = require('joi');

const createSchema = Joi.object({
  lesson_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  is_present: Joi.boolean().strict().required(),
  reason: Joi.string().trim().pattern(/^[^\0]*$/).max(150).allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  lesson_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  is_present: Joi.boolean().strict().optional(),
  reason: Joi.string().trim().pattern(/^[^\0]*$/).max(150).allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
