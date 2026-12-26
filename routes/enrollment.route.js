const express = require('express');
const controller = require('../controller/enrollment.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Enrollments management
 * components:
 *   schemas:
 *     EnrollmentCreateInput:
 *       type: object
 *       required: [student_id, offering_id, enrolled_at]
 *       properties:
 *         student_id: { type: integer }
 *         offering_id: { type: integer }
 *         enrolled_at: { type: string, format: date-time }
 *         final_grade: { type: integer, nullable: true }
 *     EnrollmentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         student_id: { type: integer }
 *         offering_id: { type: integer }
 *         enrolled_at: { type: string, format: date-time }
 *         final_grade: { type: integer, nullable: true }
 */

/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     summary: Create an enrollment
 *     tags: [Enrollments]
 *     operationId: enrollments_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EnrollmentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all enrollments
 *     tags: [Enrollments]
 *     operationId: enrollments_getAll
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
 *         name: offering_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of enrollments }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/enrollments/search:
 *   get:
 *     summary: Search enrollments
 *     tags: [Enrollments]
 *     operationId: enrollments_search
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
 * /api/enrollments/{id}:
 *   get:
 *     summary: Get an enrollment by ID
 *     tags: [Enrollments]
 *     operationId: enrollments_getById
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
 *     summary: Update selected fields of an enrollment
 *     tags: [Enrollments]
 *     operationId: enrollments_update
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
 *             $ref: '#/components/schemas/EnrollmentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete an enrollment
 *     tags: [Enrollments]
 *     operationId: enrollments_remove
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
