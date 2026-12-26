const Joi = require('joi');

const createSchema = Joi.object({
  course_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  teacher_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  max_students: Joi.number().integer().positive().max(2147483647).strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  course_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  teacher_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  max_students: Joi.number().integer().positive().max(2147483647).strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
