import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.stratrgy';

@Module({
  imports: [
    UsersModule, // ให้ AuthModule รู้จัก UsersService
    PassportModule,
    JwtModule.registerAsync({ // ตั้งค่า JWT แบบ Async
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'), // อ่าน Secret Key จาก .env
        signOptions: { expiresIn: '60m' }, // Token หมดอายุใน 60 นาทื
      }),
    }),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {}
