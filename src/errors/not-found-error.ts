import { AppError } from './app-error';

export class NotFoundError extends AppError {
  shouldReport = false;

  constructor(message: string) {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}
