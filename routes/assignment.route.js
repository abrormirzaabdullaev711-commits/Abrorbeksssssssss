const express = require('express');
const controller = require('../controller/assignment.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignments management
 * components:
 *   schemas:
 *     AssignmentCreateInput:
 *       type: object
 *       required: [offering_id, title, deadline, max_score]
 *       properties:
 *         offering_id: { type: integer }
 *         title: { type: string, maxLength: 150 }
 *         description: { type: string, nullable: true }
 *         deadline: { type: string, format: date-time }
 *         max_score: { type: integer }
 *     AssignmentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         offering_id: { type: integer }
 *         title: { type: string, maxLength: 150 }
 *         description: { type: string, nullable: true }
 *         deadline: { type: string, format: date-time }
 *         max_score: { type: integer }
 */

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     summary: Create an assignment
 *     tags: [Assignments]
 *     operationId: assignments_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AssignmentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all assignments
 *     tags: [Assignments]
 *     operationId: assignments_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: offering_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of assignments }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/assignments/search:
 *   get:
 *     summary: Search assignments
 *     tags: [Assignments]
 *     operationId: assignments_search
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
 *         name: offering_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     summary: Get an assignment by ID
 *     tags: [Assignments]
 *     operationId: assignments_getById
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
 *     summary: Update selected fields of an assignment
 *     tags: [Assignments]
 *     operationId: assignments_update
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
 *             $ref: '#/components/schemas/AssignmentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete an assignment
 *     tags: [Assignments]
 *     operationId: assignments_remove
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
