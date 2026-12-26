const express = require('express');
const controller = require('../controller/bookLoan.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: BookLoans
 *   description: BookLoans management
 * components:
 *   schemas:
 *     BookLoanCreateInput:
 *       type: object
 *       required: [book_id, student_id, borrowed_at, due_date]
 *       properties:
 *         book_id: { type: integer }
 *         student_id: { type: integer }
 *         borrowed_at: { type: string, format: date }
 *         due_date: { type: string, format: date }
 *         returned_at: { type: string, format: date, nullable: true }
 *     BookLoanUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         book_id: { type: integer }
 *         student_id: { type: integer }
 *         borrowed_at: { type: string, format: date }
 *         due_date: { type: string, format: date }
 *         returned_at: { type: string, format: date, nullable: true }
 */

/**
 * @swagger
 * /api/book_loans:
 *   post:
 *     summary: Create a book loan
 *     tags: [BookLoans]
 *     operationId: book_loans_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/BookLoanCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all book loans
 *     tags: [BookLoans]
 *     operationId: book_loans_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: book_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: student_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of book loans }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/book_loans/search:
 *   get:
 *     summary: Search book loans
 *     tags: [BookLoans]
 *     operationId: book_loans_search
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
 *         name: book_id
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
 * /api/book_loans/{id}:
 *   get:
 *     summary: Get a book loan by ID
 *     tags: [BookLoans]
 *     operationId: book_loans_getById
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
 *     summary: Update selected fields of a book loan
 *     tags: [BookLoans]
 *     operationId: book_loans_update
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
 *             $ref: '#/components/schemas/BookLoanUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a book loan
 *     tags: [BookLoans]
 *     operationId: book_loans_remove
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
