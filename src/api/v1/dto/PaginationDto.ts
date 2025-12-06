import Joi from 'joi';

/**
 * Pagination DTO
 */
export class PaginationDto {
  page: number;
  pageSize: number;

  constructor(data: any) {
    const schema = Joi.object({
      page: Joi.number().integer().min(1).default(1),
      pageSize: Joi.number().integer().min(1).max(100).default(10),
    });

    const { error, value } = schema.validate(data);

    if (error) {
      throw new Error(`Validation error: ${error.message}`);
    }

    this.page = value.page;
    this.pageSize = value.pageSize;
  }
}



