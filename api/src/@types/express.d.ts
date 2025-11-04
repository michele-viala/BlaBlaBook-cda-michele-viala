// .d.ts => fichier de définition TypeScript

import type { Request } from "express";
import type { Role } from "../models/index.ts";

//Ici on étend l'interface Request d'Express pour y ajouter nos propres propriétés
declare global {
    namespace Express {
        interface Request {
            userId: number;
            userRole: Role;
            // Pour les logs des requêtes HTTP
            //   requestId?: string;
            //   log: typeof logger;
        }
    }
}