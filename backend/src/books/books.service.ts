import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBookDto } from "./dto/create-book.dto";
import { UpdateBookDto } from "./dto/update-book.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Book } from "./entities/book.entity";
import { Repository } from "typeorm";

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepository: Repository<Book>
  ) {}

  // create Book
  async create(createBookDto: CreateBookDto): Promise<Book> {
    // check for empty title and authorid
    if (!createBookDto.title || !createBookDto.authorId) {
      throw new BadRequestException({
        message: "Title and authorId are required",
      });
    }
    const newBook = this.booksRepository.create(createBookDto);
    return await this.booksRepository.save(newBook);
  }

  // get all Books
  async findAll(): Promise<Book[]> {
    return await this.booksRepository.find();
  }

  // get one Book
  async findOne(id: string): Promise<Book> {
    let book = await this.booksRepository.findOne({ where: { id } });
    if (!book) {
      throw new BadRequestException({
        message: `Book with ID ${id} not found`,
      });
    }
    return book;
  }

  async update(id: string, updateBookDto: UpdateBookDto): Promise<Book> {
    // check for empty title and authorid
    if (!updateBookDto.title || !updateBookDto.authorId) {
      throw new BadRequestException({
        message: "Title and authorId are required",
      });
    }
    const book = await this.booksRepository.findOne({ where: { id } });
    if (!book) {
      throw new BadRequestException({
        message: `Book with ID ${id} not found`, 
      });
    }
    const updatedBook = this.booksRepository.merge(book, updateBookDto); 
    return await this.booksRepository.save(updatedBook);
  }

  async remove(id: string) :Promise<Book>  {
    const book = await this.booksRepository.findOne({ where: { id } });
    if (!book) {
      throw new BadRequestException({
        message: `Book with ID ${id} not found`,
      });
    }
    return await this.booksRepository.remove(book);
  }
}
