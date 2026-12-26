const express = require('express');
const controller = require('../controller/student.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Students management
 * components:
 *   schemas:
 *     StudentCreateInput:
 *       type: object
 *       required: [group_id, first_name, last_name, birth_date, gender, enrolled_at, status]
 *       properties:
 *         group_id: { type: integer }
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         birth_date: { type: string, format: date }
 *         gender: { type: string, maxLength: 10 }
 *         email: { type: string, maxLength: 120, format: email, nullable: true }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         enrolled_at: { type: string, format: date }
 *         status: { type: string, maxLength: 20 }
 *     StudentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         group_id: { type: integer }
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         birth_date: { type: string, format: date }
 *         gender: { type: string, maxLength: 10 }
 *         email: { type: string, maxLength: 120, format: email, nullable: true }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         enrolled_at: { type: string, format: date }
 *         status: { type: string, maxLength: 20 }
 */

/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a student
 *     tags: [Students]
 *     operationId: students_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     operationId: students_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: group_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of students }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/students/search:
 *   get:
 *     summary: Search students
 *     tags: [Students]
 *     operationId: students_search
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
 *         name: group_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get a student by ID
 *     tags: [Students]
 *     operationId: students_getById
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
 *     summary: Update selected fields of a student
 *     tags: [Students]
 *     operationId: students_update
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
 *             $ref: '#/components/schemas/StudentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a student
 *     tags: [Students]
 *     operationId: students_remove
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
