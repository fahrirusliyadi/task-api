// Request Logger Middleware
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { logger } from '../utils/logger';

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