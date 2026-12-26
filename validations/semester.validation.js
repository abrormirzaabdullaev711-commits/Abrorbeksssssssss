const Joi = require('joi');

const createSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(30).required(),
  start_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  end_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
}).custom((v, helpers) => {
  if (v.start_date != null && v.end_date != null && v.start_date >= v.end_date) {
    return helpers.error('any.invalid', { field: 'end_date', reason: 'Semestr tugashi boshlanishidan keyin bo‘lishi kerak.' });
  }
  return v;
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(30).optional(),
  start_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  end_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
}).custom((changes, helpers) => {
  // Tekshirishda eski qiymatlarni ham hisobga olamiz.
  const v = { ...helpers.prefs.context, ...changes };
  if (v.start_date != null && v.end_date != null && v.start_date >= v.end_date) {
    return helpers.error('any.invalid', { field: 'end_date', reason: 'Semestr tugashi boshlanishidan keyin bo‘lishi kerak.' });
  }
  return changes;
}).min(1).required();

module.exports = { createSchema, updateSchema };
