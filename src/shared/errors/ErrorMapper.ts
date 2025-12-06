import { BaseError } from './BaseError';
import { HttpStatus, ErrorCode } from '@shared/constants';

/**
 * Maps various errors to HTTP responses
 */
export class ErrorMapper {
  /**
   * Convert error to response format
   */
  public static toResponse(error: Error) {
    if (error instanceof BaseError) {
      return {
        status: error.statusCode,
        body: {
          error: {
            code: error.errorCode,
            message: error.message,
          },
        },
      };
    }

    // Unknown errors
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      body: {
        error: {
          code: ErrorCode.INTERNAL_ERROR,
          message: 'An unexpected error occurred',
        },
      },
    };
  }
}



