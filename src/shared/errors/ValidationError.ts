import { BaseError } from './BaseError';
import { ErrorCode, HttpStatus } from '@shared/constants';

/**
 * Validation error class
 */
export class ValidationError extends BaseError {
  constructor(message: string = 'Validation failed') {
    super(message, HttpStatus.BAD_REQUEST, ErrorCode.VALIDATION_ERROR);
  }
}



