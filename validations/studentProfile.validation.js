const Joi = require('joi');

const createSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  passport_series: Joi.string().trim().pattern(/^[^\0]*$/).max(10).allow(null).default(null),
  home_address: Joi.string().trim().pattern(/^[^\0]*$/).max(200).allow(null).default(null),
  city: Joi.string().trim().pattern(/^[^\0]*$/).max(60).allow(null).default(null),
  has_dormitory: Joi.boolean().strict().required(),
  photo_url: Joi.string().trim().pattern(/^[^\0]*$/).uri({ scheme: ['http', 'https'] }).max(255).allow(null).default(null),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  student_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  passport_series: Joi.string().trim().pattern(/^[^\0]*$/).max(10).allow(null).optional(),
  home_address: Joi.string().trim().pattern(/^[^\0]*$/).max(200).allow(null).optional(),
  city: Joi.string().trim().pattern(/^[^\0]*$/).max(60).allow(null).optional(),
  has_dormitory: Joi.boolean().strict().optional(),
  photo_url: Joi.string().trim().pattern(/^[^\0]*$/).uri({ scheme: ['http', 'https'] }).max(255).allow(null).optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
