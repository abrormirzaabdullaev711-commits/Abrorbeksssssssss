const express = require('express');
const controller = require('../controller/scholarship.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Scholarships
 *   description: Scholarships management
 * components:
 *   schemas:
 *     ScholarshipCreateInput:
 *       type: object
 *       required: [name, monthly_amount]
 *       properties:
 *         name: { type: string, maxLength: 100 }
 *         monthly_amount: { type: number }
 *         min_gpa: { type: number, nullable: true }
 *     ScholarshipUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         name: { type: string, maxLength: 100 }
 *         monthly_amount: { type: number }
 *         min_gpa: { type: number, nullable: true }
 */

/**
 * @swagger
 * /api/scholarships:
 *   post:
 *     summary: Create a scholarship
 *     tags: [Scholarships]
 *     operationId: scholarships_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScholarshipCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all scholarships
 *     tags: [Scholarships]
 *     operationId: scholarships_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *     responses:
 *       200: { description: List of scholarships }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/scholarships/search:
 *   get:
 *     summary: Search scholarships
 *     tags: [Scholarships]
 *     operationId: scholarships_search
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
 * /api/scholarships/{id}:
 *   get:
 *     summary: Get a scholarship by ID
 *     tags: [Scholarships]
 *     operationId: scholarships_getById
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
 *     summary: Update selected fields of a scholarship
 *     tags: [Scholarships]
 *     operationId: scholarships_update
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
 *             $ref: '#/components/schemas/ScholarshipUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a scholarship
 *     tags: [Scholarships]
 *     operationId: scholarships_remove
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
