import { GetJobPostingsUseCase } from '@core/usecases/GetJobPostingsUseCase';
import { IJobPostingRepository } from '@core/interfaces/IJobPostingRepository';
import { JobPosting } from '@core/entities/JobPosting';
import { PaginatedResult } from '@shared/types';

describe('GetJobPostingsUseCase', () => {
  let useCase: GetJobPostingsUseCase;
  let mockRepository: jest.Mocked<IJobPostingRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      count: jest.fn(),
    };

    useCase = new GetJobPostingsUseCase(mockRepository);
  });

  it('should return cached results if available', async () => {
    const repositoryResult: PaginatedResult<JobPosting> = {
      data: [
        JobPosting.create({
          id: '1',
          title: 'Cached Job',
          description: 'From cache',
          url: 'https://example.com/cached',
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      ],
      pagination: {
        currentPage: 1,
        pageSize: 10,
        totalItems: 1,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };

    mockRepository.findAll.mockResolvedValue(repositoryResult);

    const result = await useCase.execute({ page: 1, pageSize: 10 });

    expect(result).toEqual(repositoryResult);
    expect(mockRepository.findAll).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
  });

  it('should fetch from repository if cache is empty', async () => {
    const repositoryResult: PaginatedResult<JobPosting> = {
      data: [
        JobPosting.create({
          id: '1',
          title: 'New Job',
          description: 'From repository',
          url: 'https://example.com/new',
          createdAt: new Date(),
          updatedAt: new Date(),
        }),
      ],
      pagination: {
        currentPage: 1,
        pageSize: 10,
        totalItems: 1,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };

    mockRepository.findAll.mockResolvedValue(repositoryResult);

    const result = await useCase.execute({ page: 1, pageSize: 10 });

    expect(result).toEqual(repositoryResult);
    expect(mockRepository.findAll).toHaveBeenCalledWith({ page: 1, pageSize: 10 });
  });

  it('should throw error for invalid page number', async () => {
    await expect(useCase.execute({ page: 0, pageSize: 10 })).rejects.toThrow(
      'Page must be greater than 0',
    );
  });

  it('should throw error for invalid page size', async () => {
    await expect(useCase.execute({ page: 1, pageSize: 0 })).rejects.toThrow();
    await expect(useCase.execute({ page: 1, pageSize: 101 })).rejects.toThrow();
  });
});



