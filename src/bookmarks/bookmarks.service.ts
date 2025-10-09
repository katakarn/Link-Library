// src/bookmarks/bookmarks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // 1. Import PrismaService
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';

@Injectable()
export class BookmarksService {
  // 2. Inject PrismaService เข้ามาผ่าน constructor
  constructor(private prisma: PrismaService) {}

  // 3. เขียน Logic ใหม่ทั้งหมดโดยใช้ Prisma
  // หมายเหตุ: userId ตอนนี้เราจะ hardcode ไปก่อน ในบทถัดไปจะแก้
  async create(createBookmarkDto: CreateBookmarkDto) {
    return this.prisma.bookmark.create({
      data: {
        ...createBookmarkDto,
        userId: 1, // TODO: แก้เป็น user จริงในบท Authentication
      },
    });
  }

  async findAll() {
    return this.prisma.bookmark.findMany({ where: { userId: 1 } });
  }

  async findOne(id: number) {
    const bookmark = await this.prisma.bookmark.findFirst({
      where: { id: id, userId: 1 },
    });
    if (!bookmark) {
      throw new NotFoundException(`Bookmark with ID ${id} not found`);
    }
    return bookmark;
  }

  async update(id: number, updateBookmarkDto: UpdateBookmarkDto) {
    // เช็คให้แน่ใจว่า bookmark นี้มีอยู่และเป็นของ user คนนี้
    await this.findOne(id);
    return this.prisma.bookmark.update({
      where: { id: id },
      data: updateBookmarkDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.bookmark.delete({ where: { id: id } });
  }
}