import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { BookmarksService } from './bookmarks.service';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';
import { AuthGuard } from '@nestjs/passport';
import type { User } from '@prisma/client'
import { GetUser } from '../auth/decorator/get-user.decorator';

@UseGuards(AuthGuard('jwt'))
@Controller('bookmarks')
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) { }

  @Post()
  create(@GetUser() user: User, @Body() createBookmarkDto: CreateBookmarkDto) {
    // 2. ใช้ @GetUser() เพื่อดึง User แล้วส่งต่อไปให้ service
    return this.bookmarksService.create(user.id, createBookmarkDto);
  }

  @Get()
  findAll(@GetUser() user: User) {
    return this.bookmarksService.findAll(user.id);
  }

  @Get(':id')
  findOne(@GetUser() user: User, @Param('id', ParseIntPipe) id: number) {
    return this.bookmarksService.findOne(user.id, id);
  }

  @Patch(':id')
  update(
    @GetUser() user: User,
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookmarkDto: UpdateBookmarkDto,
  ) {
    return this.bookmarksService.update(user.id, id, updateBookmarkDto);
  }

  @Delete(':id')
  remove(@GetUser() user: User, @Param('id', ParseIntPipe) id: number) {
    return this.bookmarksService.remove(user.id, id);
  }
}