import { PrismaClient } from "../../prisma/generated/client/client.ts";

// On exporte les interfaces utiles du module
export * from "../../prisma/generated/client/client.ts";

// On crée un client de connexion vers la base de données
export const prisma = new PrismaClient();
