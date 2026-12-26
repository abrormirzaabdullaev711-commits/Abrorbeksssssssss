const express = require('express');
const controller = require('../controller/attendance.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance management
 * components:
 *   schemas:
 *     AttendanceCreateInput:
 *       type: object
 *       required: [lesson_id, student_id, is_present]
 *       properties:
 *         lesson_id: { type: integer }
 *         student_id: { type: integer }
 *         is_present: { type: boolean }
 *         reason: { type: string, maxLength: 150, nullable: true }
 *     AttendanceUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         lesson_id: { type: integer }
 *         student_id: { type: integer }
 *         is_present: { type: boolean }
 *         reason: { type: string, maxLength: 150, nullable: true }
 */

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     summary: Create an attendance
 *     tags: [Attendance]
 *     operationId: attendance_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AttendanceCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all attendance
 *     tags: [Attendance]
 *     operationId: attendance_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: lesson_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of attendance }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/attendance/search:
 *   get:
 *     summary: Search attendance
 *     tags: [Attendance]
 *     operationId: attendance_search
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
 *         name: lesson_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/attendance/{id}:
 *   get:
 *     summary: Get an attendance by ID
 *     tags: [Attendance]
 *     operationId: attendance_getById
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
 *     summary: Update selected fields of an attendance
 *     tags: [Attendance]
 *     operationId: attendance_update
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
 *             $ref: '#/components/schemas/AttendanceUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete an attendance
 *     tags: [Attendance]
 *     operationId: attendance_remove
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
