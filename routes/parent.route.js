const express = require('express');
const controller = require('../controller/parent.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parents management
 * components:
 *   schemas:
 *     ParentCreateInput:
 *       type: object
 *       required: [first_name, last_name, phone_number]
 *       properties:
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$' }
 *         workplace: { type: string, maxLength: 120, nullable: true }
 *     ParentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$' }
 *         workplace: { type: string, maxLength: 120, nullable: true }
 */

/**
 * @swagger
 * /api/parents:
 *   post:
 *     summary: Create a parent
 *     tags: [Parents]
 *     operationId: parents_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ParentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all parents
 *     tags: [Parents]
 *     operationId: parents_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *     responses:
 *       200: { description: List of parents }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/parents/search:
 *   get:
 *     summary: Search parents
 *     tags: [Parents]
 *     operationId: parents_search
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
 * /api/parents/{id}:
 *   get:
 *     summary: Get a parent by ID
 *     tags: [Parents]
 *     operationId: parents_getById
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
 *     summary: Update selected fields of a parent
 *     tags: [Parents]
 *     operationId: parents_update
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
 *             $ref: '#/components/schemas/ParentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a parent
 *     tags: [Parents]
 *     operationId: parents_remove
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
