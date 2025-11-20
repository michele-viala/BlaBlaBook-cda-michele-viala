import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import { addBookToUserLibrary } from "../services/book.service.ts";
import { GoogleBookDTOSchema } from "../../../shared/schemas/google_book_DTO.ts";
import type { GoogleBookDTO } from "../../../shared/types/bookTypes.ts";

export async function getAllBooks(req: Request, res: Response) {
  const books = await prisma.book.findMany();

  res.json(books);
}

export async function getBookById(req: Request, res: Response) {
  const { bookId } = req.params;

  const book = await prisma.book.findUnique({
    where: { id: parseInt(bookId) },
    include: {
      users: true,
      authors: { include: { author: true } },
      publisher: true,
      themes: { include: { theme: true } },
    },
  });

  if (!book) {
    return res.status(404).json({ error: "Livre non trouvé" });
  }

  res.json(book);
}

export async function getUserLibrary(req: Request, res: Response) {
  const userId = req.userId;

  const userBooks = await prisma.usersToBooks.findMany({
    where: { userId: userId },
    include: {
      book: {
        include: {
          users: true,
          authors: { include: { author: true } },
          publisher: true,
          themes: { include: { theme: true } },
        },
      },
    },
    orderBy: { assignedAt: "desc" },
  });

  // On définit le type du livre grace au type des éléments du tableau récupéré
  type UserBook = (typeof userBooks)[0];

  const userBooksDTO = userBooks.map((userBook: UserBook) => ({
    ...userBook.book,
    addedAt: userBook.assignedAt,
  }));

  res.json(userBooksDTO);
}

export async function addBookToLibrary(req: Request, res: Response) {
  const GoogleBookDTO: GoogleBookDTO = await GoogleBookDTOSchema.parseAsync(
    req.body
  );

  const response = await addBookToUserLibrary(req.userId, GoogleBookDTO);

  res.json(response);
}

export async function removeBookToLibrary(req: Request, res: Response) {
  // const { id } = await bookDeleteDTOSchema.parseAsync(req.body);
  const userId = req.userId;
  const { bookId } = req.body;
  console.log(typeof bookId, bookId);

  const bookToRemove = await prisma.book.findUnique({ where: { id: bookId } });
  if (!bookToRemove) return res.status(404).json({ error: "Livre non trouvé" });

  await prisma.usersToBooks.delete({
    where: {
      //on peut concaténer les 2 champs car il y a @@id([bookId, userId]) dans schéma prisma
      bookId_userId: {
        bookId: bookToRemove.id,
        userId: userId,
      },
    },
  });

  res.status(204).end();
}

export async function updateBook(req: Request, res: Response) {
  const userId = req.userId;
  const updatedBook = req.body;

  console.log(userId, updatedBook.statuses[0].status);

  const result = await prisma.usersToBooks.update({
    where: {
      bookId_userId: {
        bookId: updatedBook.id,
        userId: userId,
      },
    },
    data: {
      status: updatedBook.statuses[0].status,
    },
  });

  res.json(result);
}
