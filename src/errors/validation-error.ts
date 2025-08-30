/**
 * Custom error class for validation errors.
 * @module errors/validation-error
 */
import { z } from 'zod';
import { AppError } from './app-error';

/**
 * Custom error class for validation errors.
 * @extends AppError
 */
export class ValidationError extends AppError {
  /**
   * Array of validation issues.
   * @type {z.ZodIssue[]}
   */
  issues: z.ZodIssue[];

  /**
   * Flag indicating whether the error should be reported.
   * @type {boolean}
   */
  shouldReport = false;

  /**
   * Create a new ValidationError instance.
   * @param {z.ZodIssue[]} issues - Array of validation issues.
   */
  constructor(issues: z.ZodIssue[]) {
    super('Validation error', 422);
    this.name = 'ValidationError';
    this.issues = issues;
  }

  /**
   * Convert the error to a response object.
   * @returns {Object} Response object.
   */
  toResponse() {
    return {
      status: 'error',
      message: this.message,
      errors: this.issues,
    };
  }
}
