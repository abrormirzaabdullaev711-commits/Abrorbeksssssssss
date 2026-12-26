const express = require('express');
const controller = require('../controller/program.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Programs management
 * components:
 *   schemas:
 *     ProgramCreateInput:
 *       type: object
 *       required: [department_id, name, degree_level, duration_years, yearly_fee]
 *       properties:
 *         department_id: { type: integer }
 *         name: { type: string, maxLength: 120 }
 *         degree_level: { type: string, maxLength: 20 }
 *         duration_years: { type: integer }
 *         yearly_fee: { type: number }
 *     ProgramUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         department_id: { type: integer }
 *         name: { type: string, maxLength: 120 }
 *         degree_level: { type: string, maxLength: 20 }
 *         duration_years: { type: integer }
 *         yearly_fee: { type: number }
 */

/**
 * @swagger
 * /api/programs:
 *   post:
 *     summary: Create a program
 *     tags: [Programs]
 *     operationId: programs_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProgramCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all programs
 *     tags: [Programs]
 *     operationId: programs_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: department_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of programs }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/programs/search:
 *   get:
 *     summary: Search programs
 *     tags: [Programs]
 *     operationId: programs_search
 *     parameters:
 *       - in: query
 *         name: search
 *         schema: { type: string, maxLength: 100 }
 *         description: Match text or a numeric ID. Leave empty to list all records.
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: department_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     summary: Get a program by ID
 *     tags: [Programs]
 *     operationId: programs_getById
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Record found }
 *       400: { description: Invalid ID }
 *       404: { description: Not found }
 *       500: { description: Internal server error }
 *   put:
 *     summary: Update selected fields of a program
 *     tags: [Programs]
 *     operationId: programs_update
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProgramUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a program
 *     tags: [Programs]
 *     operationId: programs_remove
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Deleted }
 *       400: { description: Invalid ID }
 *       404: { description: Not found }
 *       409: { description: Referenced by other records }
 *       500: { description: Internal server error }
 */
router.get('/:id', controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
