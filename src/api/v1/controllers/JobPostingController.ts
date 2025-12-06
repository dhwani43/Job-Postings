import { Request, Response } from 'express';
import { container } from 'tsyringe';
import { GetJobPostingsUseCase } from '@core/usecases/GetJobPostingsUseCase';
import { FormatterFactory } from '@infrastructure/formatters/FormatterFactory';
import { PaginationDto } from '../dto/PaginationDto';
import { ValidationError } from '@shared/errors';
import { logger } from '@shared/logger/Logger';

/**
 * Job Posting Controller
 */
export class JobPostingController {
  static async getJobPostings(req: Request, res: Response): Promise<void> {
    try {
      const paginationDto = new PaginationDto({
        page: req.query.page,
        pageSize: req.query.pageSize,
      });

      logger.debug('Getting job postings', paginationDto);

      const getJobPostingsUseCase = container.resolve(GetJobPostingsUseCase);

      const result = await getJobPostingsUseCase.execute({
        page: paginationDto.page,
        pageSize: paginationDto.pageSize,
      });

      const formatterFactory = container.resolve(FormatterFactory);
      const format = formatterFactory.determineFormat(
        req.query.format as string,
        req.headers.accept,
      );

      const formatter = formatterFactory.create(format);
      const formattedResponse = formatter.format(result.data, result.pagination);

      res.set('Content-Type', formatter.getContentType());
      res.send(formattedResponse);
    } catch (error) {
      if (error instanceof Error && error.message.includes('Validation error')) {
        throw new ValidationError(error.message);
      }
      throw error;
    }
  }
}



