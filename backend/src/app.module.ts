import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthorsModule } from "src/authors/authors.module";
import { BooksModule } from "src/books/books.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Author } from "src/authors/entities/author.entity";
import { Book } from "src/books/entities/book.entity";

@Module({
  imports: [
    // Load environment variables from .env file
    ConfigModule.forRoot(),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: "postgres",
        host: configService.get("DB_HOST"),
        port: parseInt(configService.get("DB_PORT")),
        username: configService.get("DB_USERNAME"),
        password: configService.get("DB_PASSWORD"),
        database: configService.get("DB_NAME"),
        entities: [Author, Book],
        synchronize: true, // use synchronize false for the production
      }),
      inject: [ConfigService],
    }),

    // Feature Modules
    AuthorsModule,
    BooksModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
