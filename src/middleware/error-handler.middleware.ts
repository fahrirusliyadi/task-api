/**
 * Error Handler Middleware
 *
 * This module provides a centralized error handling middleware for Express applications.
 * It logs errors, formats error responses, and ensures consistent error handling throughout the application.
 */
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { AppError } from '../errors/app-error';

/**
 * Centralized error handling middleware for Express applications.
 * @param {Error} err - The error object
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 * @returns {void}
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (
    !(err instanceof AppError) ||
    (err instanceof AppError && err.shouldReport)
  ) {
    logger.error(err.stack);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json(err.toResponse());
  }

  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
    data: null,
  });
  next(err);
};
