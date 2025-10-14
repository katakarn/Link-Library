import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { Logger } from 'nestjs-pino';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  // เปิดใช้งาน CORS
  app.enableCors({
    origin: 'http://localhost:5173', // <-- ระบุ URL ของ Front-end ที่อนุญาต
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  app.useLogger(app.get(Logger));

  app.useGlobalFilters(new AllExceptionsFilter());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )

  const configService = app.get(ConfigService); // 1. ดึง ConfigService ออกมาจาก App
  const port = configService.get<number>('PORT') ?? 3000; // 2. อ่านค่า 'PORT' จาก .env, ถ้าไม่มีให้ใช้ 3000

  await app.listen(port); // 3. ใช้ค่า port ที่อ่านมา

  const logger = app.get(Logger);
  logger.log(`Application is running on: ${await app.getUrl}`);
}
bootstrap();
