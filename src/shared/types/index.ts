/**
 * Shared TypeScript types and interfaces
 */

export interface PaginationOptions {
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: PaginationMetadata;
}

export interface PaginationMetadata {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface JobLocation {
  addressLocality: string;
  addressRegion: string;
}

export interface JobPostingData {
  title: string;
  description: string;
  url: string;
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
}

