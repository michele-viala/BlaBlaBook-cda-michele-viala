import { PrismaClient } from "../../generated/prisma/client.ts";

// On exporte les interfaces utiles du module
export * from "../../generated/prisma/client.ts";

// On crée un client de connexion vers la base de données
export const prisma = new PrismaClient();
