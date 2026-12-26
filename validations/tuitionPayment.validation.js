const Joi = require('joi');

const createSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  amount: Joi.alternatives().try(
    Joi.number().min(0.01).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^(?!0+(?:\.0+)?$)\d{1,10}(?:\.\d{1,2})?$/)
  ).required(),
  method: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
  paid_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}[T ](?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,6})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      const time = value.replace(' ', 'T');
      return /(?:Z|[+-]\d\d:\d\d)$/.test(time) ? time : time + 'Z';
    }).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  semester_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  amount: Joi.alternatives().try(
    Joi.number().min(0.01).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^(?!0+(?:\.0+)?$)\d{1,10}(?:\.\d{1,2})?$/)
  ).optional(),
  method: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
  paid_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}[T ](?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,6})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      const time = value.replace(' ', 'T');
      return /(?:Z|[+-]\d\d:\d\d)$/.test(time) ? time : time + 'Z';
    }).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
