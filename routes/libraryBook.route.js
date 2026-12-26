const express = require('express');
const controller = require('../controller/libraryBook.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: LibraryBooks
 *   description: LibraryBooks management
 * components:
 *   schemas:
 *     LibraryBookCreateInput:
 *       type: object
 *       required: [title, author, copies_total]
 *       properties:
 *         title: { type: string, maxLength: 200 }
 *         author: { type: string, maxLength: 120 }
 *         isbn: { type: string, maxLength: 20, nullable: true }
 *         published_year: { type: integer, nullable: true }
 *         copies_total: { type: integer }
 *     LibraryBookUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         title: { type: string, maxLength: 200 }
 *         author: { type: string, maxLength: 120 }
 *         isbn: { type: string, maxLength: 20, nullable: true }
 *         published_year: { type: integer, nullable: true }
 *         copies_total: { type: integer }
 */

/**
 * @swagger
 * /api/library_books:
 *   post:
 *     summary: Create a library book
 *     tags: [LibraryBooks]
 *     operationId: library_books_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LibraryBookCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all library books
 *     tags: [LibraryBooks]
 *     operationId: library_books_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *     responses:
 *       200: { description: List of library books }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/library_books/search:
 *   get:
 *     summary: Search library books
 *     tags: [LibraryBooks]
 *     operationId: library_books_search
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
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/library_books/{id}:
 *   get:
 *     summary: Get a library book by ID
 *     tags: [LibraryBooks]
 *     operationId: library_books_getById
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
 *     summary: Update selected fields of a library book
 *     tags: [LibraryBooks]
 *     operationId: library_books_update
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
 *             $ref: '#/components/schemas/LibraryBookUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a library book
 *     tags: [LibraryBooks]
 *     operationId: library_books_remove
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
