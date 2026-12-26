const express = require('express');
const controller = require('../controller/tuitionPayment.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: TuitionPayments
 *   description: TuitionPayments management
 * components:
 *   schemas:
 *     TuitionPaymentCreateInput:
 *       type: object
 *       required: [student_id, semester_id, amount, method, paid_at]
 *       properties:
 *         student_id: { type: integer }
 *         semester_id: { type: integer }
 *         amount: { type: number }
 *         method: { type: string, maxLength: 20 }
 *         paid_at: { type: string, format: date-time }
 *     TuitionPaymentUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         student_id: { type: integer }
 *         semester_id: { type: integer }
 *         amount: { type: number }
 *         method: { type: string, maxLength: 20 }
 *         paid_at: { type: string, format: date-time }
 */

/**
 * @swagger
 * /api/tuition_payments:
 *   post:
 *     summary: Create a tuition payment
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TuitionPaymentCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all tuition payments
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_getAll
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
 *         name: semester_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of tuition payments }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/tuition_payments/search:
 *   get:
 *     summary: Search tuition payments
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_search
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
 * /api/tuition_payments/{id}:
 *   get:
 *     summary: Get a tuition payment by ID
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_getById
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
 *     summary: Update selected fields of a tuition payment
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_update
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
 *             $ref: '#/components/schemas/TuitionPaymentUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a tuition payment
 *     tags: [TuitionPayments]
 *     operationId: tuition_payments_remove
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
