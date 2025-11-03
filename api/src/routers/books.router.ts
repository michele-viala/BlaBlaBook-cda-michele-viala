import { Router } from "express";
import * as booksController from "../controllers/books.controller.ts"

export const booksRouter = Router();

booksRouter.get("/books", booksController.getAllBooks);
booksRouter.get("/books/:bookId", booksController.getBookById);

booksRouter.get("/library/mine", booksController.getUserLibrary);