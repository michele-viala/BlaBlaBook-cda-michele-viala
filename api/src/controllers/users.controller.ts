import type { Request, Response } from "express";

import { prisma } from "../models/index.ts"

export async function getAllUsers(req: Request, res: Response) {
    const users = await prisma.user.findMany({
        omit: { password: true }
    });
    res.json(users)
};

export async function getOneUser(req: Request, res: Response) {

    const { userId } = req.params;

    const user = await prisma.user.findUnique({
        where: {
            id: parseInt(userId)
        }
    });
    if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(user);
};

export async function getUserBooks(req: Request, res: Response) {

    const { userId } = req.params;

    const userBooks = await prisma.usersToBooks.findMany({
        where: {
            userId: parseInt(userId)
        },
        include: {
            book: {
                select: {
                    title: true,
                }
            }
        }
    });
    res.json(userBooks)
};

export async function getUserBook(req: Request, res: Response) {

    const { userId } = req.params;
    const { bookId } = req.params;

    const userBook = await prisma.usersToBooks.findFirst({
        where: {
            userId: parseInt(userId),
            bookId: parseInt(bookId)
        },
        include: {
            book: {
                select: {
                    title: true,
                }
            }
        }
    });
    res.json(userBook)
}