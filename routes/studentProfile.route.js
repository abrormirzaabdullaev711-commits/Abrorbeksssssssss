const express = require('express');
const controller = require('../controller/studentProfile.controller');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: StudentProfiles
 *   description: StudentProfiles management
 * components:
 *   schemas:
 *     StudentProfileCreateInput:
 *       type: object
 *       required: [student_id, has_dormitory]
 *       properties:
 *         student_id: { type: integer }
 *         passport_series: { type: string, maxLength: 10, nullable: true }
 *         home_address: { type: string, maxLength: 200, nullable: true }
 *         city: { type: string, maxLength: 60, nullable: true }
 *         has_dormitory: { type: boolean }
 *         photo_url: { type: string, maxLength: 255, format: uri, nullable: true }
 *     StudentProfileUpdateInput:
 *       type: object
 *       minProperties: 1
 *       description: Send only the fields you want to change.
 *       properties:
 *         student_id: { type: integer }
 *         passport_series: { type: string, maxLength: 10, nullable: true }
 *         home_address: { type: string, maxLength: 200, nullable: true }
 *         city: { type: string, maxLength: 60, nullable: true }
 *         has_dormitory: { type: boolean }
 *         photo_url: { type: string, maxLength: 255, format: uri, nullable: true }
 */

/**
 * @swagger
 * /api/student_profiles:
 *   post:
 *     summary: Create a student profile
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_create
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentProfileCreateInput'
 *     responses:
 *       201: { description: Created }
 *       400: { description: Validation error or invalid reference }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   get:
 *     summary: Get all student profiles
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_getAll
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
 *     responses:
 *       200: { description: List of student profiles }
 *       400: { description: Invalid filter or page }
 *       500: { description: Internal server error }
 */
router.post('/', controller.create);
router.get('/', controller.getAll);

/**
 * @swagger
 * /api/student_profiles/search:
 *   get:
 *     summary: Search student profiles
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_search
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
 *     responses:
 *       200: { description: Matching records }
 *       400: { description: Invalid search or filter }
 *       500: { description: Internal server error }
 */
router.get('/search', controller.search);

/**
 * @swagger
 * /api/student_profiles/{id}:
 *   get:
 *     summary: Get a student profile by ID
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_getById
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
 *     summary: Update selected fields of a student profile
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_update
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
 *             $ref: '#/components/schemas/StudentProfileUpdateInput'
 *     responses:
 *       200: { description: Updated }
 *       400: { description: Invalid ID or data }
 *       404: { description: Not found }
 *       409: { description: Duplicate record }
 *       500: { description: Internal server error }
 *   delete:
 *     summary: Delete a student profile
 *     tags: [StudentProfiles]
 *     operationId: student_profiles_remove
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
