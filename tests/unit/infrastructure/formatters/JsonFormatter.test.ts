import { JsonFormatter } from '@infrastructure/formatters/JsonFormatter';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginationMetadata } from '@shared/types';

describe('JsonFormatter', () => {
  let formatter: JsonFormatter;

  beforeEach(() => {
    formatter = new JsonFormatter();
  });

  it('should format job postings to JSON', () => {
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
    const parsed = JSON.parse(result);

    expect(parsed.jobPostings).toHaveLength(1);
    expect(parsed.jobPostings[0].title).toBe('Senior Developer');
    expect(parsed.jobPostings[0].description).toBe('We are hiring');
    expect(parsed.jobPostings[0].url).toBe('https://example.com/job1');
  });

  it('should include pagination metadata', () => {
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
    const parsed = JSON.parse(result);

    expect(parsed._meta).toBeDefined();
    expect(parsed._meta.currentPage).toBe(2);
    expect(parsed._meta.pageSize).toBe(10);
    expect(parsed._meta.totalItems).toBe(50);
    expect(parsed._meta.totalPages).toBe(5);
    expect(parsed._meta.hasNextPage).toBe(true);
    expect(parsed._meta.hasPreviousPage).toBe(true);
  });

  it('should include HAL-style links', () => {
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
    const parsed = JSON.parse(result);

    expect(parsed._links).toBeDefined();
    expect(parsed._links.self).toBe('/api/v1/job-postings?page=2&pageSize=10');
    expect(parsed._links.next).toBe('/api/v1/job-postings?page=3&pageSize=10');
    expect(parsed._links.previous).toBe('/api/v1/job-postings?page=1&pageSize=10');
  });

  it('should return correct content type', () => {
    expect(formatter.getContentType()).toBe('application/json');
  });
});



