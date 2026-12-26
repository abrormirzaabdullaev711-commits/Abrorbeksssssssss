const Joi = require('joi');

const createSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(80).required(),
  address: Joi.string().trim().pattern(/^[^\0]*$/).max(150).required(),
  floors: Joi.number().integer().positive().max(2147483647).strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  name: Joi.string().trim().pattern(/^[^\0]*$/).max(80).optional(),
  address: Joi.string().trim().pattern(/^[^\0]*$/).max(150).optional(),
  floors: Joi.number().integer().positive().max(2147483647).strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
