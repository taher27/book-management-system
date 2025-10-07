# Book Catalog API (NestJS + TypeORM + Zod + Fastify)

## This is a backend service for managing a catalog of books and their authors, built with NestJS, Fastify for performance, TypeORM for database interaction, and Zod for request validation.

# Tech Stack
Language: Node.js with TypeScript

Framework: NestJS

HTTP Server: Fastify

ORM: TypeORM

Validation: Zod

Setup Steps
Clone the repository:

git clone [repository-url]
cd book-catalog-api

Install dependencies:

npm install

Configure Environment:
Create a .env file in the project root with the required environment variables (see below). We will use a simple SQLite file for local development.

Seed Database (Optional):
Populate the database with sample data.

npm run seed

Required Environment Variables
Create a file named .env in the root directory:

# Database Configuration (Using SQLite for simplicity)
DATABASE_URL="file:./dev.db"

# Application Port
PORT=3000

Common Scripts
Script

Description

npm run start:dev

Starts the application in watch mode (hot-reloads on file changes).

npm run build

Compiles TypeScript files to JavaScript in the dist directory.

npm run start:prod

Runs the compiled application from the dist folder.

Resets the database (drops and recreates tables).


API Endpoints
Resource

Method

Path

Description

Authors

GET

/api/v1/authors

Find all authors.



GET

/api/v1/authors/:id

Find one author by ID.



POST

/api/v1/authors

Create a new author.



PATCH

/api/v1/authors/:id

Update an author.



DELETE

/api/v1/authors/:id

Delete an author (and cascade delete their books).

Books

GET

/api/v1/books

Find all books.



GET

/api/v1/books/:id

Find one book by ID.



POST

/api/v1/books

Create a new book.



PATCH

/api/v1/books/:id

Update a book.



DELETE

/api/v1/books/:id

Delete a book.

