const express = require('express');
const controller = require('../controller/studentParent.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: StudentParents
 *   description: StudentParents management
 * components:
 *   schemas:
 *     StudentParentCreateInput:
 *       type: object
 *       required: [student_id, parent_id, relation]
 *       properties:
 *         student_id: { type: integer }
 *         parent_id: { type: integer }
 *         relation: { type: string, maxLength: 20 }
 *     StudentParentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         student_id: { type: integer }
 *         parent_id: { type: integer }
 *         relation: { type: string, maxLength: 20 }
 */

/**
 * @swagger
 * /api/student_parents:
 *   post:
 *     summary: Create a student parent
 *     tags: [StudentParents]
 *     operationId: student_parents_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentParentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all student parents
 *     tags: [StudentParents]
 *     operationId: student_parents_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: parent_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of student parents }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/student_parents/search:
 *   get:
 *     summary: Search student parents
 *     tags: [StudentParents]
 *     operationId: student_parents_search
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
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: parent_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/student_parents/{id}:
 *   get:
 *     summary: Get a student parent by ID
 *     tags: [StudentParents]
 *     operationId: student_parents_getById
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
 *     summary: Update selected fields of a student parent
 *     tags: [StudentParents]
 *     operationId: student_parents_update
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
 *             $ref: '#/components/schemas/StudentParentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a student parent
 *     tags: [StudentParents]
 *     operationId: student_parents_remove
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
