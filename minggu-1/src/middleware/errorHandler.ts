import { type Request, type Response, type NextFunction } from 'express';
import { errorResponse } from '../utils/responses.js';
import { type ValidationError } from '../types/index.js';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} - ${err.message}`);
  console.error(err.stack);

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors: ValidationError[] | undefined;

  // Handle validation errors from express-validator
  if (err.name === 'ValidationError' || Array.isArray(err)) {
    statusCode = 400;
    message = 'Validasi gagal';
    errors = Array.isArray(err) ? err : [{
      field: 'unknown',
      message: err.message
    }];
  }

  // Send error response
  res.status(statusCode).json(
    errorResponse(message, statusCode, errors)
  );
};