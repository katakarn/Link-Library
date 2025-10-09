import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookmarkDto } from './dto/create-bookmark.dto';
import { UpdateBookmarkDto } from './dto/update-bookmark.dto';

// สร้าง Interface เพื่อกำหนดหน้าตาของข้อมูล Bookmark
export interface Bookmark {
  id: number;
  title: string;
  url: string;
  description?: string;
}

@Injectable()
export class BookmarksService {
  // สร้าง Arrary เพื่อเก็บข้อมูล Bookmark ชั่วคราว
  private bookmarks: Bookmark[] = [];
  private idCounter = 1;

  create(createBookmarkDto: CreateBookmarkDto): Bookmark {
    const newBookmark: Bookmark = {
      id: this.idCounter++,
      ...createBookmarkDto
    };
    this.bookmarks.push(newBookmark);
    return newBookmark;
  }

  findAll(): Bookmark[] {
    return this.bookmarks;
  }

  findOne(id: number): Bookmark {
    const bookmark = this.bookmarks.find((b) => b.id === id);
    if (!bookmark) {
      // ถ้าหาไม่เจอ ให้โยน Error มาตรฐานของ NestJS
      throw new NotFoundException(`Bookmark with ID ${id} not found`);
    }
    return bookmark;
  }

  update(id: number, updateBookmarkDto: UpdateBookmarkDto): Bookmark {
    const bookmark = this.findOne(id); // ใช้ findOne เพื่อเช็คว่ามีข้อมูลจริงไหม
    const bookmarkIndex = this.bookmarks.findIndex((b) => b.id === id);

    const updatedBookmark = { ...bookmark, ...updateBookmarkDto };
    this.bookmarks[bookmarkIndex] = updatedBookmark;

    return updatedBookmark
  }

  remove(id: number): void {
    this.findOne(id);
    this.bookmarks = this.bookmarks.filter((b) => b.id !== id);
  }

}
