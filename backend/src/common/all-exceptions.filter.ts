import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { AbstractHttpAdapter } from '@nestjs/core';

// Global Exception Filter to handle all errors, including those from Prisma.
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);
  // Use AbstractHttpAdapter to be compatible with both Express and Fastify
  constructor(private readonly httpAdapter: AbstractHttpAdapter) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();

    let httpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errorResponse: any = { message };

    if (exception instanceof HttpException) {
      // Handle NestJS HttpExceptions (e.g., BadRequestException from Zod pipe)
      httpStatus = exception.getStatus();
      errorResponse = exception.getResponse();
    } else {
      // Log all other unknown errors
      this.logger.error('Unhandled Exception', exception);
    }

    const responseBody = {
      statusCode: httpStatus,
      timestamp: new Date().toISOString(),
      path: this.httpAdapter.getRequestUrl(ctx.getRequest()),
      ...errorResponse,
    };

    this.httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
  }
}
