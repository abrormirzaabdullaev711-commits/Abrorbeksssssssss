const express = require('express');
const controller = require('../controller/faculty.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Faculties
 *   description: Faculties management
 * components:
 *   schemas:
 *     FacultyCreateInput:
 *       type: object
 *       required: [name]
 *       properties:
 *         name: { type: string, maxLength: 100 }
 *         dean_name: { type: string, maxLength: 100, nullable: true }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         founded_year: { type: integer, nullable: true }
 *     FacultyUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         name: { type: string, maxLength: 100 }
 *         dean_name: { type: string, maxLength: 100, nullable: true }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         founded_year: { type: integer, nullable: true }
 */

/**
 * @swagger
 * /api/faculties:
 *   post:
 *     summary: Create a faculty
 *     tags: [Faculties]
 *     operationId: faculties_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FacultyCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all faculties
 *     tags: [Faculties]
 *     operationId: faculties_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *     responses:
 *       200: { description: List of faculties }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/faculties/search:
 *   get:
 *     summary: Search faculties
 *     tags: [Faculties]
 *     operationId: faculties_search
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
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/faculties/{id}:
 *   get:
 *     summary: Get a faculty by ID
 *     tags: [Faculties]
 *     operationId: faculties_getById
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
 *     summary: Update selected fields of a faculty
 *     tags: [Faculties]
 *     operationId: faculties_update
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
 *             $ref: '#/components/schemas/FacultyUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a faculty
 *     tags: [Faculties]
 *     operationId: faculties_remove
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
