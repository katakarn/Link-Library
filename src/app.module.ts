import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BookmarksModule } from './bookmarks/bookmarks.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({ // 1. เพิ่ม ConfigModule เข้าไป
      isGlobal: true, // 2. ตั้งเป็น global ทำให้เรียกใข้ได้ทุกที่โดยไม่ต้อง inmport ซ้ำ
    }),
    LoggerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        pinoHttp: {
          timestamp: false,
          transport:
            configService.get<string>('NODE_ENV') !== 'production'
              ? {
                target: 'pino-pretty',
                options: {
                  singleLine: true,
                  colorize: true,
                  levelFirst: true,
                  ignore: 'pid,hostname'
                },
              }
              : undefined,
          level:
            configService.get<string>('NODE_ENV') !== 'production'
              ? 'debug'
              : 'info'
        }
      }),
    }),
    BookmarksModule,
    PrismaModule,
    AuthModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
