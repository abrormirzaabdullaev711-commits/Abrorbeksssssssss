const Joi = require('joi');

const createSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  title: Joi.string().trim().pattern(/^[^\0]*$/).max(150).required(),
  description: Joi.string().trim().pattern(/^[^\0]*$/).max(100000).allow(null).default(null),
  deadline: Joi.string()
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
  max_score: Joi.number().integer().positive().max(2147483647).strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  title: Joi.string().trim().pattern(/^[^\0]*$/).max(150).optional(),
  description: Joi.string().trim().pattern(/^[^\0]*$/).max(100000).allow(null).optional(),
  deadline: Joi.string()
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
  max_score: Joi.number().integer().positive().max(2147483647).strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
