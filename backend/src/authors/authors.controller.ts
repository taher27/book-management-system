import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';

@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Post()
  async create(@Body() createAuthorDto: CreateAuthorDto) {
    await this.authorsService.create(createAuthorDto);
    return {message: 'Author created successfully'}
  }

  @Get()
  async findAll() {
    const authors = await this.authorsService.findAll();
    return {
      success: true,
      message: 'Authors retrieved successfully',
      data: authors,
    }
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    const author = this.authorsService.findOne(id);
    return {
      success: true,
      message: 'Author retrieved successfully',
      data: author,
    }
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthorDto: UpdateAuthorDto) {
    return this.authorsService.update(id, updateAuthorDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authorsService.remove(id);
  }
}
