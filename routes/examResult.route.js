const express = require('express');
const controller = require('../controller/examResult.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: ExamResults
 *   description: ExamResults management
 * components:
 *   schemas:
 *     ExamResultCreateInput:
 *       type: object
 *       required: [exam_id, student_id, score, is_retake]
 *       properties:
 *         exam_id: { type: integer }
 *         student_id: { type: integer }
 *         score: { type: integer }
 *         is_retake: { type: boolean }
 *     ExamResultUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         exam_id: { type: integer }
 *         student_id: { type: integer }
 *         score: { type: integer }
 *         is_retake: { type: boolean }
 */

/**
 * @swagger
 * /api/exam_results:
 *   post:
 *     summary: Create an exam result
 *     tags: [ExamResults]
 *     operationId: exam_results_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ExamResultCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all exam results
 *     tags: [ExamResults]
 *     operationId: exam_results_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: exam_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of exam results }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/exam_results/search:
 *   get:
 *     summary: Search exam results
 *     tags: [ExamResults]
 *     operationId: exam_results_search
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
 *         name: exam_id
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
 * /api/exam_results/{id}:
 *   get:
 *     summary: Get an exam result by ID
 *     tags: [ExamResults]
 *     operationId: exam_results_getById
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
 *     summary: Update selected fields of an exam result
 *     tags: [ExamResults]
 *     operationId: exam_results_update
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
 *             $ref: '#/components/schemas/ExamResultUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete an exam result
 *     tags: [ExamResults]
 *     operationId: exam_results_remove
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
