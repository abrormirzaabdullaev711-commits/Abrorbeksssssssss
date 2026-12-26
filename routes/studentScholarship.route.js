const express = require('express');
const controller = require('../controller/studentScholarship.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: StudentScholarships
 *   description: StudentScholarships management
 * components:
 *   schemas:
 *     StudentScholarshipCreateInput:
 *       type: object
 *       required: [student_id, scholarship_id, semester_id, awarded_at]
 *       properties:
 *         student_id: { type: integer }
 *         scholarship_id: { type: integer }
 *         semester_id: { type: integer }
 *         awarded_at: { type: string, format: date }
 *     StudentScholarshipUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         student_id: { type: integer }
 *         scholarship_id: { type: integer }
 *         semester_id: { type: integer }
 *         awarded_at: { type: string, format: date }
 */

/**
 * @swagger
 * /api/student_scholarships:
 *   post:
 *     summary: Create a student scholarship
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentScholarshipCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all student scholarships
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_getAll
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
 *         name: scholarship_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: semester_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of student scholarships }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/student_scholarships/search:
 *   get:
 *     summary: Search student scholarships
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_search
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
 *         name: scholarship_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: semester_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/student_scholarships/{id}:
 *   get:
 *     summary: Get a student scholarship by ID
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_getById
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
 *     summary: Update selected fields of a student scholarship
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_update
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
 *             $ref: '#/components/schemas/StudentScholarshipUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a student scholarship
 *     tags: [StudentScholarships]
 *     operationId: student_scholarships_remove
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
