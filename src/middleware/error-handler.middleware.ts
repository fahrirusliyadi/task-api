// Error Handler Middleware
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { AppError } from '../errors/app-error';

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
