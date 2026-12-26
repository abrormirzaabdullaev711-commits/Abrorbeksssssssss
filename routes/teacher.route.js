const express = require('express');
const controller = require('../controller/teacher.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teachers management
 * components:
 *   schemas:
 *     TeacherCreateInput:
 *       type: object
 *       required: [department_id, first_name, last_name, email, hire_date, salary]
 *       properties:
 *         department_id: { type: integer }
 *         supervisor_id: { type: integer, nullable: true }
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         academic_degree: { type: string, maxLength: 30, nullable: true }
 *         email: { type: string, maxLength: 120, format: email }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         hire_date: { type: string, format: date }
 *         salary: { type: number }
 *     TeacherUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         department_id: { type: integer }
 *         supervisor_id: { type: integer, nullable: true }
 *         first_name: { type: string, maxLength: 50 }
 *         last_name: { type: string, maxLength: 50 }
 *         academic_degree: { type: string, maxLength: 30, nullable: true }
 *         email: { type: string, maxLength: 120, format: email }
 *         phone_number: { type: string, maxLength: 20, pattern: '^\+998[0-9]{9}$', nullable: true }
 *         hire_date: { type: string, format: date }
 *         salary: { type: number }
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     summary: Create a teacher
 *     tags: [Teachers]
 *     operationId: teachers_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeacherCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all teachers
 *     tags: [Teachers]
 *     operationId: teachers_getAll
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
 *       - in: query
 *         name: supervisor_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of teachers }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/teachers/search:
 *   get:
 *     summary: Search teachers
 *     tags: [Teachers]
 *     operationId: teachers_search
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
 *       - in: query
 *         name: supervisor_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     summary: Get a teacher by ID
 *     tags: [Teachers]
 *     operationId: teachers_getById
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
 *     summary: Update selected fields of a teacher
 *     tags: [Teachers]
 *     operationId: teachers_update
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
 *             $ref: '#/components/schemas/TeacherUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a teacher
 *     tags: [Teachers]
 *     operationId: teachers_remove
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
