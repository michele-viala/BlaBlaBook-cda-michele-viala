import type { Request, Response } from "express";

import { prisma } from "../models/index.ts"

export async function getAllBooks(req: Request, res: Response){
    const books = await prisma.book.findMany()

    res.json(books)
};

export async function getBookById(req: Request, res: Response){

    const { bookId } = req.params;

    const book = await prisma.book.findUnique({
        where: {id: parseInt(bookId)}
    });
    if(!book){
        return res.status(404).json({error:"Livre non trouvé" })
    }
    res.json(book)
}

export async function getUserLibrary(req:Request, res: Response) {
    res.send("coucou")
};