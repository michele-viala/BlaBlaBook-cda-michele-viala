import jwt, { type JwtPayload } from "jsonwebtoken";
import crypto from "node:crypto";
import { prisma, Role, type User } from "../models/index.ts";
import type { Response } from "express";
import { config } from "../../config.ts";

//Typage du token
interface Token {
  token: string;
  expiresInMS: number;
}

//Typage du payload
export interface AuthPayload extends JwtPayload {
  userId: number;
  userRole: Role;
  username: string; 
}

//Temps d'expiration des tokens
const ONE_HOUR_IN_MILLISECONDS = 1 * 60 * 60 * 1000;
const ONE_WEEK_IN_MILLISECONDS = 7 * 24 * 60 * 60 * 1000;

//Fonction pour générer un JWT
export function generateAuthentificationTokens(user: User) {

    const payload = { userId: user.id, role: user.role, username: user.username }
    const accessToken = jwt.sign(payload, config.jwtSecret, { expiresIn: `${ONE_HOUR_IN_MILLISECONDS}ms` })

    // Refresh token : ici on génère une chaîne aléatoire (64 bytes → encodée en base64)
    const refreshToken = crypto.randomBytes(64).toString("base64");

    // Renvoyer les tokens
    return {
        accessToken: {
            token: accessToken,
            expiresInMS: ONE_HOUR_IN_MILLISECONDS
        },
        refreshToken: {
            token: refreshToken,
            expiresInMS: ONE_WEEK_IN_MILLISECONDS
        }
    };
}

//Fonction pour décoder le JWT
export function verifyAndDecodeJWT(accessToken: string): AuthPayload {
  try {

    const jwtPayload = jwt.verify(accessToken, config.jwtSecret) as AuthPayload; // Caster le type pour se faciliter la vie
    return jwtPayload;

  } catch (error) {
    // si le token n'est pas valide ou expiré, renvoyer une 401
    console.error(error);
    throw new Error("Invalid or expired token");
  }
}

//On sauvegarde le refresh token dans notre BDD
export async function saveRefreshToken(user: User, refreshToken: Token) {
  await prisma.refreshToken.create({ data: {
    token: refreshToken.token,
    user_id: user.id,
    issued_at: new Date(),                                                 // Maintenant 
    expires_at: new Date(new Date().valueOf() + refreshToken.expiresInMS), // Maintenant + 7J
  }});
}

//on stocke les 2 tokens dans les cookies
export function setTokensInCookies(res: Response, accessToken: Token, refreshToken: Token) {

  res.cookie("accessToken", accessToken.token, {
    httpOnly: true, // Le cookie ne sera pas lisible via "document.cookie" côté frontend par sécurité // ==> éviter les XSS
    maxAge: accessToken.expiresInMS, // 1h de validité du cookie

    // Pour des cookies sécurisés cross-origin il faut :
    secure: true,     // les cookies cross-origin, c'est seulement en HTTPS ! EN gros : Le cookie ne sera envoyé que via HTTPS
    sameSite: "none"  // Autorise l’envoi du cookie depuis un autre domaine : Front -> Back
  });

  res.cookie("refreshToken", refreshToken.token, {
    path: "/api/auth/refresh", // Afin que le cookie ne soit transmis du front->back uniquement sur la route /api/auth/refresh
    httpOnly: true, // Le cookie ne sera pas lisible via "document.cookie" côté frontend par sécurité // ==> éviter les XSS
    maxAge: refreshToken.expiresInMS, // 7j de validité du cookie
    secure: false,     // ⬅️ FALSE pour localhost sinon "true"
    sameSite: "lax"    // ⬅️ "lax" pour localhost sinon "none"
  });
}

//Résumé du fichier 
// On définit la structure des tokens (accessToken et refreshToken) et du payload JWT (userId, userRole).

// On génère un JWT signé (access token) et un refresh token aléatoire avec generateAuthentificationTokens().

// On vérifie et décode un JWT via verifyAndDecodeJWT().

// On sauvegarde le refresh token en base de données avec saveRefreshToken().

// On stocke les deux tokens dans des cookies sécurisés HTTP-only via setTokensInCookies().

// On gère l’authentification sécurisée côté serveur et navigateur, avec protection contre XSS et bonne pratique pour l’expiration des tokens.