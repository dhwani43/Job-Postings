import { JobPosting } from '@core/entities/JobPosting';

describe('JobPosting Entity', () => {
  it('should create a valid job posting', () => {
    const jobPosting = JobPosting.create({
      id: '1',
      title: 'Senior Developer',
      description: 'We are hiring',
      url: 'https://example.com/job1',
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    });

    expect(jobPosting.id).toBe('1');
    expect(jobPosting.title).toBe('Senior Developer');
    expect(jobPosting.description).toBe('We are hiring');
    expect(jobPosting.url).toBe('https://example.com/job1');
  });

  it('should throw error for empty title', () => {
    expect(() => {
      JobPosting.create({
        id: '1',
        title: '',
        description: 'Description',
        url: 'https://example.com/job1',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }).toThrow('Title is required');
  });

  it('should throw error for empty description', () => {
    expect(() => {
      JobPosting.create({
        id: '1',
        title: 'Title',
        description: '',
        url: 'https://example.com/job1',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }).toThrow('Description is required');
  });

  it('should throw error for invalid URL', () => {
    expect(() => {
      JobPosting.create({
        id: '1',
        title: 'Title',
        description: 'Description',
        url: 'invalid-url',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }).toThrow('Invalid URL format');
  });

  it('should convert to plain object', () => {
    const createdAt = new Date('2024-01-01');
    const updatedAt = new Date('2024-01-02');

    const jobPosting = JobPosting.create({
      id: '1',
      title: 'Title',
      description: 'Description',
      url: 'https://example.com/job1',
      createdAt,
      updatedAt,
    });

    const obj = jobPosting.toObject();

    expect(obj).toEqual({
      id: '1',
      title: 'Title',
      description: 'Description',
      url: 'https://example.com/job1',
      createdAt,
      updatedAt,
    });
  });
});



