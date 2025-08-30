/**
 * Validation Middleware
 *
 * This module provides a middleware for validating request data against a schema.
 * It uses the Zod library for schema validation and throws a ValidationError if the data is invalid.
 */
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ValidationError } from '../errors/validation-error';

/**
 * Middleware for validating request data against a schema.
 * @param {z.ZodSchema} schema - The Zod schema to validate against
 * @returns {Function} - The validation middleware function
 */
export const validateSchema =
  (schema: z.ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw new ValidationError(error.issues);
      }
      throw error;
    }
  };
