import { BaseError } from './BaseError';
import { ErrorCode, HttpStatus } from '@shared/constants';

/**
 * Database error class
 */
export class DatabaseError extends BaseError {
  constructor(message: string = 'Database operation failed') {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR, ErrorCode.DATABASE_ERROR);
  }
}



