const Joi = require('joi');

const createSchema = Joi.object({
  group_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  birth_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  gender: Joi.string().trim().pattern(/^[^\0]*$/).max(10).required(),
  email: Joi.string().trim().pattern(/^[^\0]*$/).email({ tlds: { allow: false } }).max(120).lowercase().allow(null).default(null),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).default(null),
  enrolled_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  status: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
}).custom((v, helpers) => {
  if (v.birth_date != null && v.enrolled_at != null && v.birth_date >= v.enrolled_at) {
    return helpers.error('any.invalid', { field: 'enrolled_at', reason: 'Tug‘ilgan sana qabul sanasidan oldin bo‘lishi kerak.' });
  }
  return v;
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  group_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  birth_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  gender: Joi.string().trim().pattern(/^[^\0]*$/).max(10).optional(),
  email: Joi.string().trim().pattern(/^[^\0]*$/).email({ tlds: { allow: false } }).max(120).lowercase().allow(null).optional(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).optional(),
  enrolled_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  status: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
}).custom((changes, helpers) => {
  // Tekshirishda eski qiymatlarni ham hisobga olamiz.
  const v = { ...helpers.prefs.context, ...changes };
  if (v.birth_date != null && v.enrolled_at != null && v.birth_date >= v.enrolled_at) {
    return helpers.error('any.invalid', { field: 'enrolled_at', reason: 'Tug‘ilgan sana qabul sanasidan oldin bo‘lishi kerak.' });
  }
  return changes;
}).min(1).required();

module.exports = { createSchema, updateSchema };
