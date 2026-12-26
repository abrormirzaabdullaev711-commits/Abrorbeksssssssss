const Joi = require('joi');

const createSchema = Joi.object({
  building_id: Joi.number().integer().positive().max(2147483647).strict().required(),
  room_number: Joi.string().trim().pattern(/^[^\0]*$/).max(10).required(),
  capacity: Joi.number().integer().positive().max(2147483647).strict().required(),
  room_type: Joi.string().trim().pattern(/^[^\0]*$/).max(20).required(),
  has_projector: Joi.boolean().strict().required(),
}).required();

// PUT so‘rovida kamida bitta maydon yuboriladi.
const updateSchema = Joi.object({
  building_id: Joi.number().integer().positive().max(2147483647).strict().optional(),
  room_number: Joi.string().trim().pattern(/^[^\0]*$/).max(10).optional(),
  capacity: Joi.number().integer().positive().max(2147483647).strict().optional(),
  room_type: Joi.string().trim().pattern(/^[^\0]*$/).max(20).optional(),
  has_projector: Joi.boolean().strict().optional(),
}).min(1).required();

module.exports = { createSchema, updateSchema };
