const express = require('express');
const controller = require('../controller/coursePrerequisite.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: CoursePrerequisites
 *   description: CoursePrerequisites management
 * components:
 *   schemas:
 *     CoursePrerequisiteCreateInput:
 *       type: object
 *       required: [course_id, prerequisite_id]
 *       properties:
 *         course_id: { type: integer }
 *         prerequisite_id: { type: integer }
 *     CoursePrerequisiteUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         course_id: { type: integer }
 *         prerequisite_id: { type: integer }
 */

/**
 * @swagger
 * /api/course_prerequisites:
 *   post:
 *     summary: Create a course prerequisite
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CoursePrerequisiteCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all course prerequisites
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: course_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: prerequisite_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of course prerequisites }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/course_prerequisites/search:
 *   get:
 *     summary: Search course prerequisites
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_search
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
 *         name: course_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: prerequisite_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/course_prerequisites/{id}:
 *   get:
 *     summary: Get a course prerequisite by ID
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_getById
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
 *     summary: Update selected fields of a course prerequisite
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_update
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
 *             $ref: '#/components/schemas/CoursePrerequisiteUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a course prerequisite
 *     tags: [CoursePrerequisites]
 *     operationId: course_prerequisites_remove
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
