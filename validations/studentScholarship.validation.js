const Joi = require('joi');

const createSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  scholarship_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  awarded_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  scholarship_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  awarded_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
