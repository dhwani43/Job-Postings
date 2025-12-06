import { JobLocation } from '@shared/types';

/**
 * JobPosting domain entity
 */
export class JobPosting {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly url: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly baseSalary?: string,
    public readonly jobBenefits?: string,
    public readonly datePosted?: Date,
    public readonly educationRequirements?: string,
    public readonly employmentType?: string,
    public readonly experienceRequirements?: string,
    public readonly incentiveCompensation?: string,
    public readonly industry?: string,
    public readonly jobLocation?: JobLocation,
    public readonly occupationalCategory?: string,
    public readonly qualifications?: string,
    public readonly responsibilities?: string,
    public readonly salaryCurrency?: string,
    public readonly skills?: string,
    public readonly specialCommitments?: string,
    public readonly workHours?: string,
  ) {
    this.validate();
  }

  /**
   * Validate entity business rules
   */
  private validate(): void {
    if (!this.title || this.title.trim().length === 0) {
      throw new Error('Title is required');
    }

    if (!this.description || this.description.trim().length === 0) {
      throw new Error('Description is required');
    }

    if (!this.url || this.url.trim().length === 0) {
      throw new Error('URL is required');
    }

    if (!this.isValidUrl(this.url)) {
      throw new Error('Invalid URL format');
    }
  }

  /**
   * Check if URL is valid
   */
  private isValidUrl(url: string): boolean {
    try {
      // eslint-disable-next-line no-new
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Factory method to create JobPosting from data
   */
  public static create(data: {
    id: string;
    title: string;
    description: string;
    url: string;
    createdAt: Date;
    updatedAt: Date;
    baseSalary?: string;
    jobBenefits?: string;
    datePosted?: Date;
    educationRequirements?: string;
    employmentType?: string;
    experienceRequirements?: string;
    incentiveCompensation?: string;
    industry?: string;
    jobLocation?: JobLocation;
    occupationalCategory?: string;
    qualifications?: string;
    responsibilities?: string;
    salaryCurrency?: string;
    skills?: string;
    specialCommitments?: string;
    workHours?: string;
  }): JobPosting {
    return new JobPosting(
      data.id,
      data.title,
      data.description,
      data.url,
      data.createdAt,
      data.updatedAt,
      data.baseSalary,
      data.jobBenefits,
      data.datePosted,
      data.educationRequirements,
      data.employmentType,
      data.experienceRequirements,
      data.incentiveCompensation,
      data.industry,
      data.jobLocation,
      data.occupationalCategory,
      data.qualifications,
      data.responsibilities,
      data.salaryCurrency,
      data.skills,
      data.specialCommitments,
      data.workHours,
    );
  }

  /**
   * Convert to plain object
   */
  public toObject() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      url: this.url,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      baseSalary: this.baseSalary,
      jobBenefits: this.jobBenefits,
      datePosted: this.datePosted,
      educationRequirements: this.educationRequirements,
      employmentType: this.employmentType,
      experienceRequirements: this.experienceRequirements,
      incentiveCompensation: this.incentiveCompensation,
      industry: this.industry,
      jobLocation: this.jobLocation,
      occupationalCategory: this.occupationalCategory,
      qualifications: this.qualifications,
      responsibilities: this.responsibilities,
      salaryCurrency: this.salaryCurrency,
      skills: this.skills,
      specialCommitments: this.specialCommitments,
      workHours: this.workHours,
    };
  }
}

