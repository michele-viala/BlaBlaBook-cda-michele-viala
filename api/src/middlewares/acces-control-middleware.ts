import type { Request, Response, NextFunction } from "express";
import type { Role } from "../models/index.ts";
import { verifyAndDecodeJWT } from "../lib/tokens.ts";

//Ce middleware ne laisse passer que les membres

function extractAccessToken(req: Request): string {
  // On cherche l'access token dans les cookies
  //req.cookies?.accessToken = Si req.cookies existe, alors essaye d’accéder à accessToken
  if (typeof req.cookies?.accessToken === "string") {
    return req.cookies.accessToken;
  }

  // Sinon on cherche l'access token dans le header Authorization ("Bearer XXXX")
  if (typeof req.headers?.authorization?.split(" ")[1] === "string") {
    return req.headers.authorization.split(" ")[1];
  }

  // S'il n'y a pas d'accessToken,
  // alors, on throw une erreur Unauthrorized qui remonte à notre global-error-handler
  // qui s'occupe de renvoyer une 401
  throw new Error("Missing access token");
}


// Si Prisma n'avait pas exporté le type Role, on aurait du le coder à la main de cette manière
// type Role = "member" | "author" | "admin";
export function checkRoles(roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      // On récupère le token
      const accessToken = extractAccessToken(req);

      // On le vérifie / décode
      const { role, userId } = verifyAndDecodeJWT(accessToken);

      // Vérification du rôle
      if (!roles.includes(role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      // On attache les infos à req
      req.userId = userId;
      req.userRole = role;

      // On passe au middleware suivant
      next();
    } catch (err: any) {
      // Gestion des erreurs (token manquant, invalide, etc.)
      console.error("Auth error:", err.message);
      return res.status(401).json({ message: "Unauthorized" });
    }
  };
}

