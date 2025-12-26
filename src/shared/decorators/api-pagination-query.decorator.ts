// Note: Install @nestjs/swagger package to use ApiQuery decorator
// This is a placeholder decorator for pagination query parameters
// Usage: Add @Query('page') and @Query('limit') directly in controllers
export function ApiPaginationQuery() {
  // This decorator is a placeholder for Swagger documentation
  // Install @nestjs/swagger and uncomment below for Swagger support:
  // import { applyDecorators } from '@nestjs/common';
  // import { ApiQuery } from '@nestjs/swagger';
  // return applyDecorators(
  //   ApiQuery({ name: 'page', required: false, type: Number }),
  //   ApiQuery({ name: 'limit', required: false, type: Number }),
  // );
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // Placeholder - no-op decorator
  };
}

