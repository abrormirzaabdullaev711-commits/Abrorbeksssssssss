const express = require('express');
const controller = require('../controller/schedule.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Schedules management
 * components:
 *   schemas:
 *     ScheduleCreateInput:
 *       type: object
 *       required: [offering_id, room_id, week_day, start_time, end_time]
 *       properties:
 *         offering_id: { type: integer }
 *         room_id: { type: integer }
 *         week_day: { type: integer }
 *         start_time: { type: string }
 *         end_time: { type: string }
 *     ScheduleUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         offering_id: { type: integer }
 *         room_id: { type: integer }
 *         week_day: { type: integer }
 *         start_time: { type: string }
 *         end_time: { type: string }
 */

/**
 * @swagger
 * /api/schedules:
 *   post:
 *     summary: Create a schedule
 *     tags: [Schedules]
 *     operationId: schedules_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ScheduleCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all schedules
 *     tags: [Schedules]
 *     operationId: schedules_getAll
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1, minimum: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 100, minimum: 1, maximum: 500 }
 *       - in: query
 *         name: offering_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: room_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: List of schedules }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/schedules/search:
 *   get:
 *     summary: Search schedules
 *     tags: [Schedules]
 *     operationId: schedules_search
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
 *         name: offering_id
 *         schema: { type: integer, minimum: 1 }
 *       - in: query
 *         name: room_id
 *         schema: { type: integer, minimum: 1 }
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/schedules/{id}:
 *   get:
 *     summary: Get a schedule by ID
 *     tags: [Schedules]
 *     operationId: schedules_getById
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
 *     summary: Update selected fields of a schedule
 *     tags: [Schedules]
 *     operationId: schedules_update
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
 *             $ref: '#/components/schemas/ScheduleUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a schedule
 *     tags: [Schedules]
 *     operationId: schedules_remove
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
