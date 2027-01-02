import type { ErrorRequestHandler } from 'express';
import type { ErrorCode } from '../../shared/analysis.ts';

export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: ErrorCode,
    options?: ErrorOptions,
  ) {
    super(code, options);
  }
}

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const known =
    error instanceof AppError
      ? error
      : error.code === 'LIMIT_FILE_SIZE'
        ? new AppError(413, 'FILE_TOO_LARGE')
        : error.type || error.name === 'MulterError'
        ? new AppError(400, 'INVALID_INPUT')
        : new AppError(500, 'INTERNAL_ERROR');
  if (known.status >= 500 || known.cause) console.error(error);
  res.status(known.status).json({ code: known.code });
};
