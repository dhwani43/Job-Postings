import { injectable } from 'tsyringe';
import { BaseFormatter } from './BaseFormatter';
import { CONTENT_TYPES } from '@shared/constants';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationMetadata } from '@shared/types';

/**
 * JSON formatter implementation (HAL+JSON style)
 */
@injectable()
export class JsonFormatter extends BaseFormatter {
  /**
   * Format job postings to JSON
   */
  format(data: JobPosting[], metadata?: PaginationMetadata): string {
    const jobPostings = data.map((job) => {
      const posting: any = {
        id: job.id,
        title: job.title,
        description: job.description,
        url: job.url,
        createdAt: job.createdAt,
        updatedAt: job.updatedAt,
      };

      // Add optional fields if they exist
      if (job.baseSalary) posting.baseSalary = job.baseSalary;
      if (job.jobBenefits) posting.jobBenefits = job.jobBenefits;
      if (job.datePosted) posting.datePosted = job.datePosted;
      if (job.educationRequirements) posting.educationRequirements = job.educationRequirements;
      if (job.employmentType) posting.employmentType = job.employmentType;
      if (job.experienceRequirements) posting.experienceRequirements = job.experienceRequirements;
      if (job.incentiveCompensation) posting.incentiveCompensation = job.incentiveCompensation;
      if (job.industry) posting.industry = job.industry;
      if (job.jobLocation) posting.jobLocation = job.jobLocation;
      if (job.occupationalCategory) posting.occupationalCategory = job.occupationalCategory;
      if (job.qualifications) posting.qualifications = job.qualifications;
      if (job.responsibilities) posting.responsibilities = job.responsibilities;
      if (job.salaryCurrency) posting.salaryCurrency = job.salaryCurrency;
      if (job.skills) posting.skills = job.skills;
      if (job.specialCommitments) posting.specialCommitments = job.specialCommitments;
      if (job.workHours) posting.workHours = job.workHours;

      return posting;
    });

    const response: any = {
      jobPostings,
    };

    if (metadata) {
      response._meta = {
        currentPage: metadata.currentPage,
        pageSize: metadata.pageSize,
        totalItems: metadata.totalItems,
        totalPages: metadata.totalPages,
        hasNextPage: metadata.hasNextPage,
        hasPreviousPage: metadata.hasPreviousPage,
      };

      response._links = {
        self: `/api/v1/job-postings?page=${metadata.currentPage}&pageSize=${metadata.pageSize}`,
      };

      if (metadata.hasNextPage) {
        response._links.next = `/api/v1/job-postings?page=${metadata.currentPage + 1}&pageSize=${metadata.pageSize}`;
      }

      if (metadata.hasPreviousPage) {
        response._links.previous = `/api/v1/job-postings?page=${metadata.currentPage - 1}&pageSize=${metadata.pageSize}`;
      }
    }

    return JSON.stringify(response, null, 2);
  }

  /**
   * Get content type
   */
  getContentType(): string {
    return CONTENT_TYPES.JSON;
  }
}



