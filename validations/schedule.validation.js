const Joi = require('joi');

const createSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  room_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  week_day: Joi.number().integer().min(1).max(7).strict().required(),
  start_time: Joi.string().pattern(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/).required(),
  end_time: Joi.string().pattern(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/).required(),
}).custom((v, helpers) => {
  if (v.start_time != null && v.end_time != null && !(v.start_time.padEnd(8, ':00') < v.end_time.padEnd(8, ':00'))) {
    return helpers.error('any.invalid', { field: 'end_time', reason: 'Dars tugash vaqti boshlanishidan keyin bo‘lishi kerak.' });
  }
  return v;
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  offering_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  room_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  week_day: Joi.number().integer().min(1).max(7).strict().optional(),
  start_time: Joi.string().pattern(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/).optional(),
  end_time: Joi.string().pattern(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/).optional(),
}).custom((changes, helpers) => {
  // Tekshirishda eski qiymatlarni ham hisobga olamiz.
  const v = { ...helpers.prefs.context, ...changes };
  if (v.start_time != null && v.end_time != null && !(v.start_time.padEnd(8, ':00') < v.end_time.padEnd(8, ':00'))) {
    return helpers.error('any.invalid', { field: 'end_time', reason: 'Dars tugash vaqti boshlanishidan keyin bo‘lishi kerak.' });
  }
  return changes;
}).min(1).required();

module.exports = { createSchema, updateSchema };
