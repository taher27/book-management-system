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

  update(id: number, updateBookDto: UpdateBookDto) {
    return `This action updates a #${id} book`;
  }

  remove(id: number) {
    return `This action removes a #${id} book`;
  }
}
