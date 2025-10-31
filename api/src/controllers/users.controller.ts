import type { Request, Response } from "express";

import { prisma } from "../models/index.ts"

export async function getAllUsers(req: Request, res: Response) {
    const users = await prisma.user.findMany({
        omit: { password: true }
    });
    res.json(users)
};

export async function getOneUser(req: Request, res: Response) {
    const userId = parseInt(req.params.id);
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(user);
};

export async function getUserBooks (req: Request, res: Response) {
    const userId = parseInt(req.params.id);
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include : {books : {}}
    })
    if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
    }
    res.json(user.books);
};