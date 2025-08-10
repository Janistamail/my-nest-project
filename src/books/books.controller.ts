import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get('list')
  async getAllBooks() {
    return await this.booksService.findAll();
  }

  @Post('author')
  async getBooksByAuthor(@Body('author') author: string) {
    if (!author) throw new BadRequestException('Author is required'); //400

    return await this.booksService.findByAuthor(author);
  }
}
