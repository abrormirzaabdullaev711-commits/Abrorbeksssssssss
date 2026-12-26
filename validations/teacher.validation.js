const Joi = require('joi');

const createSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  supervisor_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).default(null),
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).required(),
  academic_degree: Joi.string().trim().pattern(/^[^\0]*$/).max(30).allow(null).default(null),
  email: Joi.string().trim().pattern(/^[^\0]*$/).email({ tlds: { allow: false } }).max(120).lowercase().required(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).default(null),
  hire_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).required(),
  salary: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  supervisor_id: Joi.number().integer().positive().max(2147483647).strict().allow(null).optional(),
  first_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  last_name: Joi.string().trim().pattern(/^[^\0]*$/).max(50).optional(),
  academic_degree: Joi.string().trim().pattern(/^[^\0]*$/).max(30).allow(null).optional(),
  email: Joi.string().trim().pattern(/^[^\0]*$/).email({ tlds: { allow: false } }).max(120).lowercase().optional(),
  phone_number: Joi.string().length(13).pattern(/^\+998[0-9]{9}$/).strict().allow(null).optional(),
  hire_date: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .custom((value, helpers) => {
      const day = value.slice(0, 10);
      const date = new Date(day + 'T00:00:00Z');
      if (day.startsWith('0000') || isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) {
        return helpers.error('any.invalid', { reason: 'Haqiqiy kalendar sanasini kiriting.' });
      }
      return value;
    }).optional(),
  salary: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
