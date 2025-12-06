import { injectable, inject } from 'tsyringe';
import { IJobPostingRepository } from '@core/interfaces/IJobPostingRepository';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationOptions, PaginatedResult } from '@shared/types';
import { config } from '@config/app.config';
import { logger } from '@shared/logger/Logger';

/**
 * Use case for getting job postings with pagination
 */
@injectable()
export class GetJobPostingsUseCase {
  constructor(
    @inject('IJobPostingRepository') private repository: IJobPostingRepository,
  ) {}

  /**
   * Execute the use case
   */
  async execute(options: PaginationOptions): Promise<PaginatedResult<JobPosting>> {
    // Validate pagination options
    this.validatePaginationOptions(options);

    // Get from repository
    logger.debug('Fetching job postings from repository', options);
    const result = await this.repository.findAll(options);

    return result;
  }

  /**
   * Validate pagination options
   */
  private validatePaginationOptions(options: PaginationOptions): void {
    if (options.page < 1) {
      throw new Error('Page must be greater than 0');
    }

    if (options.pageSize < 1 || options.pageSize > config.pagination.maxPageSize) {
      throw new Error(`Page size must be between 1 and ${config.pagination.maxPageSize}`);
    }
  }
}

