import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Cookie parser middleware
  app.use(cookieParser());

  // Global prefix
  app.setGlobalPrefix('api');

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // CORS - Allow credentials (cookies) to be sent from frontend
  app.enableCors({
    origin: true, // Allow all origins (you can specify specific origins in production)
    credentials: true, // Allow cookies to be sent
  });

  // Debug middleware: log all incoming requests
  app.use((req, res, next) => {
    console.log('Incoming Request:', req.method, req.url);
    next();
  });

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('Course Management API')
    .setDescription(
      'Complete Course Management & Content Module built with NestJS, PostgreSQL, and Prisma',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'JWT-auth',
    )
    .addTag('Health', 'Health check endpoints')
    .addTag('Courses', 'Course management endpoints')
    .addTag('Instructors', 'Instructor related endpoints')
    .addTag('Sections', 'Section management endpoints')
    .addTag('Topics', 'Topic management endpoints')
    .addTag('Payments', 'Payment processing endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
