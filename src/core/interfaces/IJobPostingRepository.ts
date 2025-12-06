import { JobPosting } from '@core/entities/JobPosting';
import { PaginationOptions, PaginatedResult, JobPostingData } from '@shared/types';

/**
 * Repository interface for JobPosting
 */
export interface IJobPostingRepository {
  /**
   * Find all job postings with pagination
   */
  findAll(options: PaginationOptions): Promise<PaginatedResult<JobPosting>>;

  /**
   * Find job posting by ID
   */
  findById(id: string): Promise<JobPosting | null>;

  /**
   * Create a new job posting
   */
  create(data: JobPostingData): Promise<JobPosting>;

  /**
   * Count total job postings
   */
  count(): Promise<number>;
}



