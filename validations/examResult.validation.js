const Joi = require('joi');

const createSchema = Joi.object({
  exam_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  score: Joi.number().integer().min(0).max(2147483647).strict().required(),
  is_retake: Joi.boolean().strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  exam_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  score: Joi.number().integer().min(0).max(2147483647).strict().optional(),
  is_retake: Joi.boolean().strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
