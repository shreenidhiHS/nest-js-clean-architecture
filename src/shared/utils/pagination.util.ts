import { PaginationOptions, PaginatedResult } from '../types/pagination.types';
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from '../constants/constants';

export class PaginationUtil {
  static createOptions(page?: number, limit?: number): PaginationOptions {
    return {
      page: page && page > 0 ? page : DEFAULT_PAGE,
      limit: limit && limit > 0 ? limit : DEFAULT_PAGE_SIZE,
    };
  }

  static createResult<T>(
    data: T[],
    total: number,
    options: PaginationOptions,
  ): PaginatedResult<T> {
    const totalPages = Math.ceil(total / options.limit);

    return {
      data,
      meta: {
        page: options.page,
        limit: options.limit,
        total,
        totalPages,
      },
    };
  }

  static getSkip(page: number, limit: number): number {
    return (page - 1) * limit;
  }
}

