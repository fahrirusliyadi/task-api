/**
 * Async Handler Utility
 *
 * This module provides a utility function for handling asynchronous route handlers in Express.
 * It wraps asynchronous functions to catch any errors and pass them to the Express error handler.
 */
import { Request, Response, NextFunction } from 'express';

/**
 * Wraps an asynchronous route handler to catch any errors and pass them to the Express error handler.
 * @param {Function} fn - The asynchronous route handler function to wrap
 * @returns {Function} - The wrapped route handler function
 */
export const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };