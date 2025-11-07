import type { Request, Response } from "express";
import { prisma } from "../models/index.ts"
import { addBookToUserLibrary } from "../services/book.service.ts"

export async function getAllBooks(req: Request, res: Response) {
    const books = await prisma.book.findMany()

    res.json(books)
};

export async function getBookById(req: Request, res: Response) {

    const { bookId } = req.params;

    const book = await prisma.book.findUnique({
        where: { id: parseInt(bookId) }
    });
    if (!book) {
        return res.status(404).json({ error: "Livre non trouvé" })
    }
    res.json(book)
}


export async function getUserLibrary(req: Request, res: Response) {

    const {userId} = req.params

    const userBooks = await prisma.usersToBooks.findMany({
      where: { userId: parseInt(userId) },
      include: {
        book: {
          include: {
            authors: { include: { author: true } },
            publisher: true,
            themes: { include: { theme: true } }
          }
        }
      },
      orderBy: { assignedAt: 'desc' }
    });

    // On définit le type du livre grace au type des éléments du tableau récupéré
    type UserBook = typeof userBooks[0];

    return userBooks.map((userBook: UserBook) => ({
      ...userBook.book,
      addedAt: userBook.assignedAt
    }));
}

export async function addBookToLibrary(req: Request, res: Response) {
    
}