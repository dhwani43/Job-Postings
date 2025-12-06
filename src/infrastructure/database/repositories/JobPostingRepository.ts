import { injectable } from 'tsyringe';
import { IJobPostingRepository } from '@core/interfaces/IJobPostingRepository';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationOptions, PaginatedResult, JobPostingData } from '@shared/types';
import { JobPostingModel } from '../models/JobPostingModel';
import { DatabaseError } from '@shared/errors';
import { logger } from '@shared/logger/Logger';

/**
 * MongoDB implementation of JobPosting repository
 */
@injectable()
export class JobPostingRepository implements IJobPostingRepository {
  /**
   * Find all job postings with pagination
   */
  async findAll(options: PaginationOptions): Promise<PaginatedResult<JobPosting>> {
    try {
      const { page, pageSize } = options;
      const skip = (page - 1) * pageSize;

      // Get total count
      const totalItems = await JobPostingModel.countDocuments();

      // Get paginated results
      const documents = await JobPostingModel.find()
        .sort({ createdAt: -1, _id: 1 })
        .skip(skip)
        .limit(pageSize)
        .lean()
        .exec();

      // Convert to domain entities
      const data = documents.map((doc) =>
        JobPosting.create({
          id: doc._id.toString(),
          title: doc.title,
          description: doc.description,
          url: doc.url,
          createdAt: doc.createdAt,
          updatedAt: doc.updatedAt,
          baseSalary: doc.baseSalary,
          jobBenefits: doc.jobBenefits,
          datePosted: doc.datePosted,
          educationRequirements: doc.educationRequirements,
          employmentType: doc.employmentType,
          experienceRequirements: doc.experienceRequirements,
          incentiveCompensation: doc.incentiveCompensation,
          industry: doc.industry,
          jobLocation: doc.jobLocation,
          occupationalCategory: doc.occupationalCategory,
          qualifications: doc.qualifications,
          responsibilities: doc.responsibilities,
          salaryCurrency: doc.salaryCurrency,
          skills: doc.skills,
          specialCommitments: doc.specialCommitments,
          workHours: doc.workHours,
        }),
      );

      // Calculate pagination metadata
      const totalPages = Math.ceil(totalItems / pageSize);

      return {
        data,
        pagination: {
          currentPage: page,
          pageSize,
          totalItems,
          totalPages,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
        },
      };
    } catch (error) {
      logger.error('Error finding job postings:', error);
      throw new DatabaseError('Failed to fetch job postings');
    }
  }

  /**
   * Find job posting by ID
   */
  async findById(id: string): Promise<JobPosting | null> {
    try {
      const document = await JobPostingModel.findById(id).lean().exec();

      if (!document) {
        return null;
      }

      return JobPosting.create({
        id: document._id.toString(),
        title: document.title,
        description: document.description,
        url: document.url,
        createdAt: document.createdAt,
        updatedAt: document.updatedAt,
        baseSalary: document.baseSalary,
        jobBenefits: document.jobBenefits,
        datePosted: document.datePosted,
        educationRequirements: document.educationRequirements,
        employmentType: document.employmentType,
        experienceRequirements: document.experienceRequirements,
        incentiveCompensation: document.incentiveCompensation,
        industry: document.industry,
        jobLocation: document.jobLocation,
        occupationalCategory: document.occupationalCategory,
        qualifications: document.qualifications,
        responsibilities: document.responsibilities,
        salaryCurrency: document.salaryCurrency,
        skills: document.skills,
        specialCommitments: document.specialCommitments,
        workHours: document.workHours,
      });
    } catch (error) {
      logger.error('Error finding job posting by ID:', error);
      throw new DatabaseError('Failed to fetch job posting');
    }
  }

  /**
   * Create a new job posting
   */
  async create(data: JobPostingData): Promise<JobPosting> {
    try {
      const document = await JobPostingModel.create(data);

      return JobPosting.create({
        id: document._id.toString(),
        title: document.title,
        description: document.description,
        url: document.url,
        createdAt: document.createdAt,
        updatedAt: document.updatedAt,
        baseSalary: document.baseSalary,
        jobBenefits: document.jobBenefits,
        datePosted: document.datePosted,
        educationRequirements: document.educationRequirements,
        employmentType: document.employmentType,
        experienceRequirements: document.experienceRequirements,
        incentiveCompensation: document.incentiveCompensation,
        industry: document.industry,
        jobLocation: document.jobLocation,
        occupationalCategory: document.occupationalCategory,
        qualifications: document.qualifications,
        responsibilities: document.responsibilities,
        salaryCurrency: document.salaryCurrency,
        skills: document.skills,
        specialCommitments: document.specialCommitments,
        workHours: document.workHours,
      });
    } catch (error) {
      logger.error('Error creating job posting:', error);
      throw new DatabaseError('Failed to create job posting');
    }
  }

  /**
   * Count total job postings
   */
  async count(): Promise<number> {
    try {
      return await JobPostingModel.countDocuments();
    } catch (error) {
      logger.error('Error counting job postings:', error);
      throw new DatabaseError('Failed to count job postings');
    }
  }
}

