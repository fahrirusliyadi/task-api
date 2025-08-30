/**
 * Request Logger Middleware
 *
 * This module provides a middleware for logging incoming requests and outgoing responses.
 * It generates a unique request ID for each request and logs the request details and response details.
 */
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger';

/**
 * Middleware for logging incoming requests and outgoing responses.
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 * @returns {void}
 */
export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const requestId = uuidv4();
  const startTime = Date.now();

  logger.info({ requestId, method: req.method, path: req.path }, 'Request received');

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    logger.info({ requestId, method: req.method, path: req.path, statusCode: res.statusCode, duration }, 'Response sent');
  });

  next();
};