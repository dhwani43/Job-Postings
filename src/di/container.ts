import 'reflect-metadata';
import { container } from 'tsyringe';
import { IJobPostingRepository } from '@core/interfaces/IJobPostingRepository';
import { JobPostingRepository } from '@infrastructure/database/repositories/JobPostingRepository';
import { XmlFormatter } from '@infrastructure/formatters/XmlFormatter';
import { JsonFormatter } from '@infrastructure/formatters/JsonFormatter';
import { FormatterFactory } from '@infrastructure/formatters/FormatterFactory';
import { GetJobPostingsUseCase } from '@core/usecases/GetJobPostingsUseCase';

/**
 * Dependency Injection Container Setup
 */

// Register repositories
container.register<IJobPostingRepository>('IJobPostingRepository', {
  useClass: JobPostingRepository,
});

// Register formatters
container.registerSingleton(XmlFormatter);
container.registerSingleton(JsonFormatter);
container.registerSingleton(FormatterFactory);

// Register use cases
container.register(GetJobPostingsUseCase, {
  useClass: GetJobPostingsUseCase,
});

export { container };

