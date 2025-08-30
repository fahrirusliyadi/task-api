// Error Handler Middleware
import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';
import { NotFoundError } from '../utils/not-found-error';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.stack);

  if (err instanceof NotFoundError) {
    return res.status(404).json({
      status: 'error',
      message: err.message,
      data: null,
    });
  }

  res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
    data: null,
  });
  next(err);
};