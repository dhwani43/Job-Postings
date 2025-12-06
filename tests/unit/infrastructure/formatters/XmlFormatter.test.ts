import { XmlFormatter } from '@infrastructure/formatters/XmlFormatter';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationMetadata } from '@shared/types';

describe('XmlFormatter', () => {
  let formatter: XmlFormatter;

  beforeEach(() => {
    formatter = new XmlFormatter();
  });

  it('should format job postings to XML', () => {
    const jobPostings = [
      JobPosting.create({
        id: '1',
        title: 'Senior Developer',
        description: 'We are hiring',
        url: 'https://example.com/job1',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      }),
    ];

    const result = formatter.format(jobPostings);

    expect(result).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(result).toContain('<jobPostings>');
    expect(result).toContain('<jobPosting>');
    expect(result).toContain('<title>Senior Developer</title>');
    expect(result).toContain('<description>We are hiring</description>');
    expect(result).toContain('<url>https://example.com/job1</url>');
    expect(result).toContain('</jobPosting>');
    expect(result).toContain('</jobPostings>');
  });

  it('should escape XML special characters', () => {
    const jobPostings = [
      JobPosting.create({
        id: '1',
        title: 'Developer & Designer',
        description: 'Must know <HTML> & "CSS"',
        url: 'https://example.com/job1',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      }),
    ];

    const result = formatter.format(jobPostings);

    expect(result).toContain('Developer &amp; Designer');
    expect(result).toContain('Must know &lt;HTML&gt; &amp; &quot;CSS&quot;');
  });

  it('should include pagination metadata in attributes', () => {
    const jobPostings: JobPosting[] = [];
    const metadata: PaginationMetadata = {
      currentPage: 2,
      pageSize: 10,
      totalItems: 50,
      totalPages: 5,
      hasNextPage: true,
      hasPreviousPage: true,
    };

    const result = formatter.format(jobPostings, metadata);

    expect(result).toContain('currentPage="2"');
    expect(result).toContain('pageSize="10"');
    expect(result).toContain('totalItems="50"');
    expect(result).toContain('totalPages="5"');
    expect(result).toContain('hasNextPage="true"');
    expect(result).toContain('hasPreviousPage="true"');
  });

  it('should return correct content type', () => {
    expect(formatter.getContentType()).toBe('application/xml');
  });
});



