import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  async create(@Body() createBookDto: CreateBookDto) {
    await this.booksService.create(createBookDto);
    return { message: 'Book created successfully' };
  }

  @Get()
  async findAll() {
    const books = await this.booksService.findAll();
    return {
      success: true,
      message: 'Books retrieved successfully',
      data: books,
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const book = await this.booksService.findOne(id);
    return {
      success: true,
      message: 'Book retrieved successfully',
      data: book,
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
    const book = await this.booksService.update(id, updateBookDto);
    return {
      success: true,
      message: 'Book updated successfully',
      data: book,
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string){
    const book = await this.booksService.remove(id);
    return {
      success: true,
      message: 'Book deleted successfully',
      data: book,
    }
  }
}
