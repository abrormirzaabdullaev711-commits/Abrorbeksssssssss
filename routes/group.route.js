const express = require('express');
const controller = require('../controller/group.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Groups management
 * components:
 *   schemas:
 *     GroupCreateInput:
 *       type: object
 *       required: [program_id, name, start_year, language]
 *       properties:
 *         program_id: { type: integer }
 *         curator_id: { type: integer, nullable: true }
 *         name: { type: string, maxLength: 20 }
 *         start_year: { type: integer }
 *         language: { type: string, maxLength: 20 }
 *     GroupUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         program_id: { type: integer }
 *         curator_id: { type: integer, nullable: true }
 *         name: { type: string, maxLength: 20 }
 *         start_year: { type: integer }
 *         language: { type: string, maxLength: 20 }
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     summary: Create a group
 *     tags: [Groups]
 *     operationId: groups_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GroupCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all groups
 *     tags: [Groups]
 *     operationId: groups_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: program_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: curator_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of groups }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     summary: Search groups
 *     tags: [Groups]
 *     operationId: groups_search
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
 *         name: program_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: curator_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     summary: Get a group by ID
 *     tags: [Groups]
 *     operationId: groups_getById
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
 *     summary: Update selected fields of a group
 *     tags: [Groups]
 *     operationId: groups_update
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
 *             $ref: '#/components/schemas/GroupUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a group
 *     tags: [Groups]
 *     operationId: groups_remove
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
