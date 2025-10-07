import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';
import { ZodSchema } from 'zod';

// Global Pipe for converting Zod validation errors into NestJS BadRequestException (400)
@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema?: ZodSchema<any>) {}

  transform(value: unknown, metadata: ArgumentMetadata) {
    // Check if the current argument being processed has an associated Zod schema
    // and is a body, query, or parameter object.
    if (!this.schema || !['body', 'query', 'param'].includes(metadata.type as string)) {
      return value;
    }

    try {
      // Validate the request object against the Zod schema
      this.schema.parse(value);
      return value;
    } catch (error) {
      // Catch Zod validation error and format it nicely for a 400 Bad Request response
      if (error.issues) {
        const errorDetails = error.issues.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message,
          code: issue.code,
        }));
        throw new BadRequestException({
          statusCode: 400,
          message: 'Validation failed',
          errors: errorDetails,
        });
      }
      throw new BadRequestException('Validation failed');
    }
  }
}
