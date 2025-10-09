import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // ทำให้ PrismaService ใช้งานได้ทุกที่
@Module({
    providers: [PrismaService],
    exports: [PrismaService], // Export เพื่อให้ Module อื่นเรียกใช้งานได้
})
export class PrismaModule {}
