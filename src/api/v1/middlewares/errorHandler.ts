import { Request, Response, NextFunction } from 'express';
import { BaseError } from '@shared/errors/BaseError';
import { ErrorMapper } from '@shared/errors/ErrorMapper';
import { logger } from '@shared/logger/Logger';

/**
 * Global error handler middleware
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  logger.error('Error occurred:', {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  const response = ErrorMapper.toResponse(err);

  if (process.env.NODE_ENV !== 'production' && !(err instanceof BaseError)) {
    res.status(response.status).json({
      ...response.body,
      error: {
        ...response.body.error,
        stack: err.stack,
      },
    });
  } else {
    res.status(response.status).json(response.body);
  }
};



