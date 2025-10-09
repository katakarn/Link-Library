import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )

  const configService  = app.get(ConfigService); // 1. ดึง ConfigService ออกมาจาก App
  const port = configService.get<number>('PORT'); // 2. อ่านค่า 'PORT' จาก .env
  
  await app.listen(process.env.PORT ?? 3000); // 3. ใช้ค่า port ที่อ่านมา
  console.log(`Application is running on: ${await app.getUrl}`);// (Optional) เพิ่ม log สวยๆ
}
bootstrap();
