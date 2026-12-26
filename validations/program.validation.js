const Joi = require('joi');

const createSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(120).required(),
  degree_level: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
  duration_years: Joi.number().integer().positive().max(2147483647).strict().required(),
  yearly_fee: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  department_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(120).optional(),
  degree_level: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
  duration_years: Joi.number().integer().positive().max(2147483647).strict().optional(),
  yearly_fee: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
