import type { Request, Response } from "express";
import { prisma } from "../models/index.ts"
import { Prisma, type Book } from "../models/index.ts";

export interface FormattedBook {
    title: string;
    description: string; // ton "synopsis"
    isbn: string;
    publishDate: string; // ISO string (format que l’API t’enverra)
    numberOfPages: number;
    coverId: number;
    openLibraryId: string
    authorKeys: string[]; // ex: ["/authors/OL26320A"]
    subjects: string[];   // ex: ["Fantasy", "Adventure"]
    publisherId: number;
}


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
    res.send("coucou")
};

export async function addBookToLibrary(req: Request, res: Response) {
    //TODO validation du body + rajouter "openLibraryId" dans schema book 
    const book: FormattedBook = req.body;
    const userId = req.userId

    if (!userId) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    const newBook = await prisma.book.create({
        data: {
            title: book.title,
            description: book.description,
            isbn: book.isbn,
            publishDate: new Date(book.publishDate),
            numberOfPages: book.numberOfPages,
            coverId: book.coverId,
            openLibraryId: book.openLibraryId,
            publisherId: book.publisherId
        }
    })
}