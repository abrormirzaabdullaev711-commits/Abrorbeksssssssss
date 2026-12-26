const Joi = require('joi');

const createSchema = Joi.object({
  book_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  borrowed_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  due_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  returned_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).allow(null).default(null),
}).custom((v, helpers) => {
  if (v.borrowed_at != null && v.due_date != null && v.borrowed_at > v.due_date) {
    return helpers.error('any.invalid', { field: 'due_date', reason: 'Muddat kitob berilgan sanadan oldin bo‘lmaydi.' });
  }
  if (v.borrowed_at != null && v.returned_at != null && v.borrowed_at > v.returned_at) {
    return helpers.error('any.invalid', { field: 'returned_at', reason: 'Qaytarish sanasi berilgan sanadan oldin bo‘lmaydi.' });
  }
  return v;
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  book_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  borrowed_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  due_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  returned_at: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).allow(null).optional(),
}).custom((changes, helpers) => {
  // Tekshirishda eski qiymatlarni ham hisobga olamiz.
  const v = { ...helpers.prefs.context, ...changes };
  if (v.borrowed_at != null && v.due_date != null && v.borrowed_at > v.due_date) {
    return helpers.error('any.invalid', { field: 'due_date', reason: 'Muddat kitob berilgan sanadan oldin bo‘lmaydi.' });
  }
  if (v.borrowed_at != null && v.returned_at != null && v.borrowed_at > v.returned_at) {
    return helpers.error('any.invalid', { field: 'returned_at', reason: 'Qaytarish sanasi berilgan sanadan oldin bo‘lmaydi.' });
  }
  return changes;
}).min(1).required();

module.exports = { createSchema, updateSchema };
