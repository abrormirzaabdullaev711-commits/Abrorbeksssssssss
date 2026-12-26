const Joi = require('joi');

const createSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  room_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).default(null),
  lesson_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  topic: Joi.string().trim().pattern(/^[^\0]*$/).max(200).required(),
  lesson_type: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  room_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).optional(),
  lesson_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  topic: Joi.string().trim().pattern(/^[^\0]*$/).max(200).optional(),
  lesson_type: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
