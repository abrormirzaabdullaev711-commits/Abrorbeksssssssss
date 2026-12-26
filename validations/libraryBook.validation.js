const Joi = require('joi');

const createSchema = Joi.object({
  title: Joi.string().trim().pattern(/^[^\0]*$/).max(200).required(),
  author: Joi.string().trim().pattern(/^[^\0]*$/).max(120).required(),
  isbn: Joi.string().trim().pattern(/^[^\0]*$/).max(20).allow(null).default(null),
  published_year: Joi.number().integer().min(1).max(9999).strict().allow(null).default(null),
  copies_total: Joi.number().integer().min(0).max(2147483647).strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  title: Joi.string().trim().pattern(/^[^\0]*$/).max(200).optional(),
  author: Joi.string().trim().pattern(/^[^\0]*$/).max(120).optional(),
  isbn: Joi.string().trim().pattern(/^[^\0]*$/).max(20).allow(null).optional(),
  published_year: Joi.number().integer().min(1).max(9999).strict().allow(null).optional(),
  copies_total: Joi.number().integer().min(0).max(2147483647).strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
