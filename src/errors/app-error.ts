export class AppError extends Error {
  statusCode: number;
  shouldReport = true;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }

  toResponse() {
    return {
      status: 'error',
      message: this.message,
    };
  }
}
