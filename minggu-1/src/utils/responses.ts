import { type ApiResponse, type ValidationError, type PaginationMeta } from '../types/index.js';

export const successResponse = <T = any>(
  message: string, 
  data?: T, 
  meta?: Record<string, any> | PaginationMeta,
  statusCode: number = 200
): ApiResponse<T> => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    statusCode
  };

  if (data !== undefined) {
    response.data = data;
  }

  if (meta !== undefined) {
    response.meta = meta;
  }

  return response;
};

export const errorResponse = (
  message: string, 
  statusCode: number = 500, 
  errors?: ValidationError[]
): ApiResponse => {
  const response: ApiResponse = {
    success: false,
    message,
    statusCode
  };

  if (errors !== undefined && errors.length > 0) {
    response.errors = errors;
  }

  return response;
};

export const validationErrorResponse = (errors: ValidationError[]): ApiResponse => {
  return errorResponse('Validasi gagal', 400, errors);
};