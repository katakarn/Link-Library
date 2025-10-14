// src/bookmarks/bookmarks.service.ts
import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service'; // 1. Import PrismaService
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';

@Injectable()
export class BookmarksService {
  private readonly logger = new Logger(BookmarksService.name)

  // 2. Inject PrismaService เข้ามาผ่าน constructor
  constructor(private prisma: PrismaService) { }

  // 3. เขียน Logic ใหม่ทั้งหมดโดยใช้ Prisma
  // หมายเหตุ: userId ตอนนี้เราจะ hardcode ไปก่อน ในบทถัดไปจะแก้
  async create(userId: number, createBookmarkDto: CreateBookmarkDto) {
    return this.prisma.bookmark.create({
      data: {
        ...createBookmarkDto,
        userId: userId, // TODO: แก้เป็น user จริงในบท Authentication
      },
    });
  }

  async findAll(userId: number) {
    this.logger.log(`Fetching all bookmarks for user id: ${userId}`);
    return this.prisma.bookmark.findMany({ where: { userId } });
  }

  async findOne(userId: number, bookmarkId: number) {
    const bookmark = await this.prisma.bookmark.findFirst({
      where: { id: bookmarkId, userId: userId },
    });
    if (!bookmark) {
      throw new NotFoundException(`Bookmark with ID ${bookmarkId} not found`);
    }
    return bookmark;
  }

  async update(userId: number, bookmarkId: number, updateBookmarkDto: UpdateBookmarkDto) {
    // เช็คให้แน่ใจว่า bookmark นี้มีอยู่และเป็นของ user คนนี้
    await this.findOne(userId, bookmarkId);
    return this.prisma.bookmark.update({
      where: { id: bookmarkId },
      data: updateBookmarkDto,
    });
  }

  async remove(userId: number, bookmarkId: number) {
    await this.findOne(userId, bookmarkId);
    await this.prisma.bookmark.delete({ where: { id: bookmarkId } });
  }
}