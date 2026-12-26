const Joi = require('joi');

const createSchema = Joi.object({
  course_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  prerequisite_id: Joi.number().integer().positive().max(2147483647).strict().required(),
}).custom((v, helpers) => {
  if (v.course_id != null && v.prerequisite_id != null && v.course_id === v.prerequisite_id) {
    return helpers.error('any.invalid', { field: 'prerequisite_id', reason: 'Fan o‘ziga bog‘lanmaydi.' });
  }
  return v;
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  course_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  prerequisite_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
}).custom((changes, helpers) => {
  // Tekshirishda eski qiymatlarni ham hisobga olamiz.
  const v = { ...helpers.prefs.context, ...changes };
  if (v.course_id != null && v.prerequisite_id != null && v.course_id === v.prerequisite_id) {
    return helpers.error('any.invalid', { field: 'prerequisite_id', reason: 'Fan o‘ziga bog‘lanmaydi.' });
  }
  return changes;
}).min(1).required();

module.exports = { createSchema, updateSchema };
