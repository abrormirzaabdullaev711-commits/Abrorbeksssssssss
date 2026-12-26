const Joi = require('joi');

const createSchema = Joi.object({
  assignment_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  submitted_at: Joi.string()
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
  file_url: Joi.string().trim().pattern(/^[^\0]*$/).uri({ scheme: ['http', 'https'] }).max(255).allow(null).default(null),
  score: Joi.number().integer().min(0).max(2147483647).strict().allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  assignment_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  submitted_at: Joi.string()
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
  file_url: Joi.string().trim().pattern(/^[^\0]*$/).uri({ scheme: ['http', 'https'] }).max(255).allow(null).optional(),
  score: Joi.number().integer().min(0).max(2147483647).strict().allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
