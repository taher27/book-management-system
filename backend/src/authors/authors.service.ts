import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateAuthorDto } from "./dto/create-author.dto";
import { UpdateAuthorDto } from "./dto/update-author.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { Author } from "./entities/author.entity";
import { Repository } from "typeorm";

@Injectable()
export class AuthorsService {
  constructor(
    @InjectRepository(Author)
    private readonly authorsRepository: Repository<Author>
  ) {}

  async create(createAuthorDto: CreateAuthorDto): Promise<Author> {
    const newAuthor = this.authorsRepository.create(createAuthorDto);
    return await this.authorsRepository.save(newAuthor);
  }

  async findAll(): Promise<Author[]> {
    return await this.authorsRepository.find();
  }

  async findOne(id: string): Promise<Author> {
    let author = await this.authorsRepository.findOne({ where: { id } });
    if (!author) {
      throw new BadRequestException({
        message: `Author with ID ${id} not found`,
      });
    }
    return author;
  }

  update(id: string, updateAuthorDto: UpdateAuthorDto) {
    return `This action updates a #${id} author`;
  }

  remove(id: string) {
    return `This action removes a #${id} author`;
  }
}
