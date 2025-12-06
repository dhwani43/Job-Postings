import { injectable } from 'tsyringe';
import { BaseFormatter } from './BaseFormatter';
import { CONTENT_TYPES } from '@shared/constants';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationMetadata } from '@shared/types';

/**
 * XML formatter implementation
 */
@injectable()
export class XmlFormatter extends BaseFormatter {
  /**
   * Format job postings to XML
   */
  format(data: JobPosting[], metadata?: PaginationMetadata): string {
    const xmlDeclaration = '<?xml version="1.0" encoding="UTF-8"?>';
    
    let paginationAttributes = '';
    if (metadata) {
      paginationAttributes = `
  currentPage="${metadata.currentPage}"
  pageSize="${metadata.pageSize}"
  totalItems="${metadata.totalItems}"
  totalPages="${metadata.totalPages}"
  hasNextPage="${metadata.hasNextPage}"
  hasPreviousPage="${metadata.hasPreviousPage}"`;
    }

    const jobPostingsXml = data
      .map((job) => this.formatJobPosting(job))
      .join('\n');

    return `${xmlDeclaration}
<jobPostings${paginationAttributes}>
${jobPostingsXml}
</jobPostings>`;
  }

  /**
   * Format single job posting to XML
   */
  private formatJobPosting(job: JobPosting): string {
    let xml = `  <jobPosting>
    <id>${this.escapeXml(job.id)}</id>
    <title>${this.escapeXml(job.title)}</title>
    <description>${this.escapeXml(job.description)}</description>
    <url>${this.escapeXml(job.url)}</url>
    <createdAt>${job.createdAt.toISOString()}</createdAt>
    <updatedAt>${job.updatedAt.toISOString()}</updatedAt>`;

    // Add optional fields if they exist
    if (job.baseSalary) {
      xml += `\n    <baseSalary>${this.escapeXml(job.baseSalary)}</baseSalary>`;
    }
    if (job.jobBenefits) {
      xml += `\n    <jobBenefits>${this.escapeXml(job.jobBenefits)}</jobBenefits>`;
    }
    if (job.datePosted) {
      xml += `\n    <datePosted>${job.datePosted.toISOString()}</datePosted>`;
    }
    if (job.educationRequirements) {
      xml += `\n    <educationRequirements>${this.escapeXml(job.educationRequirements)}</educationRequirements>`;
    }
    if (job.employmentType) {
      xml += `\n    <employmentType>${this.escapeXml(job.employmentType)}</employmentType>`;
    }
    if (job.experienceRequirements) {
      xml += `\n    <experienceRequirements>${this.escapeXml(job.experienceRequirements)}</experienceRequirements>`;
    }
    if (job.incentiveCompensation) {
      xml += `\n    <incentiveCompensation>${this.escapeXml(job.incentiveCompensation)}</incentiveCompensation>`;
    }
    if (job.industry) {
      xml += `\n    <industry>${this.escapeXml(job.industry)}</industry>`;
    }
    if (job.jobLocation) {
      xml += `\n    <jobLocation>`;
      if (job.jobLocation.addressLocality) {
        xml += `\n      <addressLocality>${this.escapeXml(job.jobLocation.addressLocality)}</addressLocality>`;
      }
      if (job.jobLocation.addressRegion) {
        xml += `\n      <addressRegion>${this.escapeXml(job.jobLocation.addressRegion)}</addressRegion>`;
      }
      xml += `\n    </jobLocation>`;
    }
    if (job.occupationalCategory) {
      xml += `\n    <occupationalCategory>${this.escapeXml(job.occupationalCategory)}</occupationalCategory>`;
    }
    if (job.qualifications) {
      xml += `\n    <qualifications>${this.escapeXml(job.qualifications)}</qualifications>`;
    }
    if (job.responsibilities) {
      xml += `\n    <responsibilities>${this.escapeXml(job.responsibilities)}</responsibilities>`;
    }
    if (job.salaryCurrency) {
      xml += `\n    <salaryCurrency>${this.escapeXml(job.salaryCurrency)}</salaryCurrency>`;
    }
    if (job.skills) {
      xml += `\n    <skills>${this.escapeXml(job.skills)}</skills>`;
    }
    if (job.specialCommitments) {
      xml += `\n    <specialCommitments>${this.escapeXml(job.specialCommitments)}</specialCommitments>`;
    }
    if (job.workHours) {
      xml += `\n    <workHours>${this.escapeXml(job.workHours)}</workHours>`;
    }

    xml += `\n  </jobPosting>`;
    return xml;
  }

  /**
   * Get content type
   */
  getContentType(): string {
    return CONTENT_TYPES.XML;
  }
}



