import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { ZodValidationPipe } from './common/zod-validation.pipe';
import { AllExceptionsFilter } from './common/all-exceptions.filter';
import { HttpAdapterHost } from '@nestjs/core';

async function bootstrap() {
  // Use FastifyAdapter to switch the underlying HTTP framework from Express to Fastify
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  // Set global prefix for API versioning
  app.setGlobalPrefix('api/v1');

  // Use the custom Zod validation pipe for request body/query/params
  app.useGlobalPipes(new ZodValidationPipe());
  
  // Get HttpAdapterHost instance to initialize the exception filter correctly
  const { httpAdapter } = app.get(HttpAdapterHost);
  
  // Use the global exception filter to handle errors, including Prisma's 404 and 400
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  // Enable CORS for frontend access (adjust origins in a production environment)
  app.enableCors();

  const port = process.env.PORT || 3000;
  // Listen on 0.0.0.0 for container compatibility
  await app.listen(port, '0.0.0.0'); 
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
