import { Router } from "express";
import * as booksController from "../controllers/books.controller.ts";
import { checkRoles } from "../middlewares/acces-control-middleware.ts";

export const booksRouter = Router();

booksRouter.get("/books", booksController.getAllBooks);
booksRouter.get("/books/:bookId", booksController.getBookById);

//routes protégées par middleware d'access control
booksRouter.get(
  "/library/mine",
  checkRoles(["member", "admin"]),
  booksController.getUserLibrary
);
booksRouter.post(
  "/library/mine/",
  checkRoles(["member", "admin"]),
  booksController.addBookToLibrary
);
booksRouter.delete(
  "/library/mine/",
  checkRoles(["member", "admin"]),
  booksController.removeBookToLibrary
);
booksRouter.patch(
  "/books/:bookId",
  checkRoles(["member", "admin"]),
  booksController.updateBook
);
