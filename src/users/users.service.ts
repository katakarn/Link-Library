import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) { }

    async create(createUserDto: CreateUserDto) {
        // ทำการ Hash รหัสผ่าน
        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

        // บันทึก user ใหม่ลงฐานข้อมูล
        const newUser = await this.prisma.user.create({
            data: {
                email: createUserDto.email,
                hash: hashedPassword,
            },
            select: {
                id: true,
                email: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        // ติด ts เพราะ hash required
        // ลบรหัสผ่านออกจาก object ที่จะส่งกลับไป
        // delete newUser.hash;
        return newUser;
    }

    // หา user จาก email (สำหรับใช้ตอน login)
    async findByEmail(email: string) {
        return this.prisma.user.findUnique({
            where: { email },
        });
    }
}