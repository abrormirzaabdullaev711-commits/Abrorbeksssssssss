const Joi = require('joi');

const createSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).required(),
  monthly_amount: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).required(),
  min_gpa: Joi.alternatives().try(
    Joi.number().min(0).max(9.99).precision(2).strict(),
    Joi.string().pattern(/^\d(?:\.\d{1,2})?$/)
  ).allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(100).optional(),
  monthly_amount: Joi.alternatives().try(
    Joi.number().min(0).max(9999999999.99).precision(2).strict(),
    Joi.string().pattern(/^\d{1,10}(?:\.\d{1,2})?$/)
  ).optional(),
  min_gpa: Joi.alternatives().try(
    Joi.number().min(0).max(9.99).precision(2).strict(),
    Joi.string().pattern(/^\d(?:\.\d{1,2})?$/)
  ).allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
