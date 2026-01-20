/**
 * Response utility functions for consistent API responses
 */

export interface SuccessResponse<T = any> {
  success: true;
  message: string;
  data: T;
}

export interface ErrorResponse {
  success: false;
  message: string;
  error: any;
}

/**
 * Creates a success response object
 * @param message - Success message
 * @param data - Response data (optional)
 * @returns Success response object
 */
export function successResponse<T = any>(message: string, data: T = null): SuccessResponse<T> {
  return { success: true, message, data };
}

/**
 * Creates an error response object
 * @param message - Error message
 * @param error - Error details (optional)
 * @returns Error response object
 */
export function errorResponse(message: string, error: any = null): ErrorResponse {
  return { success: false, message, error };
}
