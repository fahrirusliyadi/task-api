/**
 * Custom error class for not found errors.
 * @module errors/not-found-error
 */
import { AppError } from './app-error';

/**
 * Custom error class for not found errors.
 * @extends AppError
 */
export class NotFoundError extends AppError {
  /**
   * Flag indicating whether the error should be reported.
   * @type {boolean}
   */
  shouldReport = false;

  /**
   * Create a new NotFoundError instance.
   * @param {string} message - Error message.
   */
  constructor(message: string) {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}
