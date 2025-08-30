/**
 * Task Routes
 *
 * This module defines the routes for the task feature, including CRUD operations for tasks.
 * The routes are defined using the Express Router and include validation middleware for the task schema.
 */
import { Router } from 'express';
import { getTasks, createTask, updateTask, deleteTask, getTask } from '../controllers/task.controller';
import { validateSchema } from '../../../middleware/validation.middleware';
import { taskSchema } from '../schemas/task.schema';

const router = Router();

/**
 * GET /tasks
 *
 * Retrieves a list of tasks based on optional query parameters.
 * @param {string} [status] - Filter tasks by status (pending, in_progress, completed)
 * @param {string} [due_date] - Filter tasks by due date (today, tomorrow, older)
 * @param {number} [page] - Page number for pagination
 * @param {number} [pageSize] - Number of tasks per page
 * @returns {Object} - JSON response with tasks and pagination information
 */
router.get('/', getTasks);

/**
 * POST /tasks
 *
 * Creates a new task with the provided data.
 * @param {Object} task - Task data to create
 * @returns {Object} - JSON response with the created task
 */
router.post('/', validateSchema(taskSchema), createTask);

/**
 * PUT /tasks/:id
 *
 * Updates an existing task with the provided data.
 * @param {string} id - ID of the task to update
 * @param {Object} task - Updated task data
 * @returns {Object} - JSON response with the updated task
 */
router.put('/:id', validateSchema(taskSchema), updateTask);

/**
 * DELETE /tasks/:id
 *
 * Deletes an existing task.
 * @param {string} id - ID of the task to delete
 * @returns {Object} - JSON response with success message
 */
router.delete('/:id', deleteTask);

/**
 * GET /tasks/:id
 *
 * Retrieves a single task by ID.
 * @param {string} id - ID of the task to retrieve
 * @returns {Object} - JSON response with the task data
 */
router.get('/:id', getTask);

export default router;