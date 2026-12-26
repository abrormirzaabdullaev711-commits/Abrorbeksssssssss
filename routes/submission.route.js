const express = require('express');
const controller = require('../controller/submission.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Submissions management
 * components:
 *   schemas:
 *     SubmissionCreateInput:
 *       type: object
 *       required: [assignment_id, student_id, submitted_at]
 *       properties:
 *         assignment_id: { type: integer }
 *         student_id: { type: integer }
 *         submitted_at: { type: string, format: date-time }
 *         file_url: { type: string, maxLength: 255, format: uri, nullable: true }
 *         score: { type: integer, nullable: true }
 *     SubmissionUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         assignment_id: { type: integer }
 *         student_id: { type: integer }
 *         submitted_at: { type: string, format: date-time }
 *         file_url: { type: string, maxLength: 255, format: uri, nullable: true }
 *         score: { type: integer, nullable: true }
 */

/**
 * @swagger
 * /api/submissions:
 *   post:
 *     summary: Create a submission
 *     tags: [Submissions]
 *     operationId: submissions_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SubmissionCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all submissions
 *     tags: [Submissions]
 *     operationId: submissions_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: assignment_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of submissions }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/submissions/search:
 *   get:
 *     summary: Search submissions
 *     tags: [Submissions]
 *     operationId: submissions_search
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
 *         name: assignment_id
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
 * /api/submissions/{id}:
 *   get:
 *     summary: Get a submission by ID
 *     tags: [Submissions]
 *     operationId: submissions_getById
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
 *     summary: Update selected fields of a submission
 *     tags: [Submissions]
 *     operationId: submissions_update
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
 *             $ref: '#/components/schemas/SubmissionUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a submission
 *     tags: [Submissions]
 *     operationId: submissions_remove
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
