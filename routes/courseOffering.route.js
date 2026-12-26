const express = require('express');
const controller = require('../controller/courseOffering.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: CourseOfferings
 *   description: CourseOfferings management
 * components:
 *   schemas:
 *     CourseOfferingCreateInput:
 *       type: object
 *       required: [course_id, semester_id, teacher_id, max_students]
 *       properties:
 *         course_id: { type: integer }
 *         semester_id: { type: integer }
 *         teacher_id: { type: integer }
 *         max_students: { type: integer }
 *     CourseOfferingUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         course_id: { type: integer }
 *         semester_id: { type: integer }
 *         teacher_id: { type: integer }
 *         max_students: { type: integer }
 */

/**
 * @swagger
 * /api/course_offerings:
 *   post:
 *     summary: Create a course offering
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CourseOfferingCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all course offerings
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_getAll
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
 *         name: semester_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: teacher_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of course offerings }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/course_offerings/search:
 *   get:
 *     summary: Search course offerings
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_search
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
 *         name: semester_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: teacher_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/course_offerings/{id}:
 *   get:
 *     summary: Get a course offering by ID
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_getById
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
 *     summary: Update selected fields of a course offering
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_update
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
 *             $ref: '#/components/schemas/CourseOfferingUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a course offering
 *     tags: [CourseOfferings]
 *     operationId: course_offerings_remove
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
