/**
 * Custom error class for application-specific errors.
 * @module errors/app-error
 */
export class AppError extends Error {
  /**
   * HTTP status code for the error.
   * @type {number}
   */
  statusCode: number;

  /**
   * Flag indicating whether the error should be reported.
   * @type {boolean}
   */
  shouldReport = true;

  /**
   * Create a new AppError instance.
   * @param {string} message - Error message.
   * @param {number} statusCode - HTTP status code.
   */
  constructor(message: string, statusCode: number = 500) {
    super(message);
    this.statusCode = statusCode;
  }

  /**
   * Convert the error to a response object.
   * @returns {Object} Response object.
   */
  toResponse() {
    return {
      status: 'error',
      message: this.message,
    };
  }
}
