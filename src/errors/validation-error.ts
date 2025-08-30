import { z } from 'zod';
import { AppError } from './app-error';

export class ValidationError extends AppError {
  issues: z.ZodIssue[];
  shouldReport = false;

  constructor(issues: z.ZodIssue[]) {
    super('Validation error', 422);
    this.name = 'ValidationError';
    this.issues = issues;
  }

  toResponse() {
    return {
      status: 'error',
      message: this.message,
      errors: this.issues,
    };
  }
}
