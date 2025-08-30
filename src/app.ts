/**
 * Express application instance.
 * @module app
 */
import express from 'express';
import cors from 'cors';
import taskRoutes from './features/task/task.module';
import { errorHandler } from './middleware/error-handler.middleware';
import { requestLogger } from './middleware/request-logger.middleware';

/**
 * Express application instance.
 * @type {express.Application}
 */
const app = express();

/**
 * Enable CORS for all routes.
 */
app.use(cors());

/**
 * Parse incoming requests with JSON payloads.
 */
app.use(express.json());

/**
 * Log incoming requests.
 */
app.use(requestLogger);

/**
 * Mount task routes at /api/tasks.
 */
app.use('/api/tasks', taskRoutes);

/**
 * Handle errors.
 */
app.use(errorHandler);

/**
 * Export the Express application instance.
 * @type {express.Application}
 */
export default app;
