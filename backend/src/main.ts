import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ValidationPipe } from '@nestjs/common';
import { HttpExceptionFilter } from './http.exception.filter';

import { NestExpressApplication } from '@nestjs/platform-express'
import { ConfigService } from '@nestjs/config';
import { resolve } from 'node:path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  app.setGlobalPrefix('api');

  app.useGlobalPipes( new ValidationPipe({
    whitelist: true,
    transform: true
  }));

  app.useGlobalFilters( new HttpExceptionFilter());

  app.enableCors({
    origin: process.env.FRONTEND_URL,
    credentials: true
  })

  const configService = app.get(ConfigService);
  const uploadsDir = resolve(
    process.cwd(), 
    configService.getOrThrow<string>('UPLOADS_DIR'));

  app.useStaticAssets(uploadsDir, {
    prefix: configService.getOrThrow<string>('UPLOADS_PREFIX')
  })

  await app.listen(process.env.PORT ?? 3000);
}

void bootstrap(
);
