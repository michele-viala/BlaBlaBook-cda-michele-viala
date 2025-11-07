import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import * as argon2 from "argon2";
import z from "zod";
import {
  generateAuthentificationTokens,
  saveRefreshToken,
  setTokensInCookies,
} from "../lib/tokens.ts";
import { BadRequestError, ConflictError } from "../lib/error.ts";

const passwordZodSchema = z
  .string()
  .min(8, "Le mot de passe doit contenir au moins 8 caractères")
  .regex(/[a-z]/, "Le mot de passe doit contenir au moins une lettre minuscule")
  .regex(/[A-Z]/, "Le mot de passe doit contenir au moins une lettre majuscule")
  .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre")
  .regex(
    /[!@#$%^&*]/,
    "Le mot de passe doit contenir au moins un caractère spécial parmi : ! @ # $ % ^ & *"
  );

export async function registerUser(req: Request, res: Response) {
  //Valider les input avec le schema zod
  const registerUserSchema = z.object({
    username: z.string().min(1),
    email: z.email(),
    password: passwordZodSchema,
    confirmPassword: passwordZodSchema,
  });

  const { username, email, password, confirmPassword } =
    await registerUserSchema.parseAsync(req.body);

  //Vérification que tous les champs sont renseignés
  if (!username || !email || !password || !confirmPassword) {
    throw new BadRequestError("Tous les champs sont requis");
  }

  if (password !== confirmPassword) {
    throw new BadRequestError(
      "Le mot de passe et la confirmation ne correspondent pas"
    );
  }

  try {
    // Vérification que l'utilisateur n'existe pas déjà
    /* SQL :
    SELECT * FROM "User" WHERE email = $1 LIMIT 1, [email] */
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictError(
        "Cet email est déjà enregistré par un utilisateur"
      );
    }

    const hash = await argon2.hash(password);

    // Création d'un nouvel utilisateur
    /*SQL :
    INSERT INTO "User" ("username", "email", "password")
    VALUES ($1, $2, $3)
    RETURNING *, [username, email, password];*/

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hash,
      },
    });

    //Générer les tokens
    const { accessToken, refreshToken } =
      generateAuthentificationTokens(newUser);
    await saveRefreshToken(newUser, refreshToken);

    // Réponse
    setTokensInCookies(res, accessToken, refreshToken);
    res.status(201).json({
      message: "Utilisateur créé avec succès",
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Erreur lors de la création de l'utilisateur." });
  }
}

export async function loginUser(req: Request, res: Response) {
  //Valider les input avec le schema zod
  const loginUserSchema = z.object({
    email: z.email(),
    password: z.string(),
  });
  const { email, password } = await loginUserSchema.parseAsync(req.body);

  //Récupérer l'utilisateur
  /* SQL :
  SELECT* FROM "User" WHERE "email" = $1 LIMIT 1, [email]*/
  const user = await prisma.user.findFirst({ where: { email } });

  try {
    //Vérifier que le l'utilisateur existe
    if (!user) {
      console.log("🔴 User not found");
      return res
        .status(401)
        .json({ message: "L'email et le mot de passe ne correspondent pas" });
    }

    //Vérifier que les mots de passe correspondent
    const isMatching = await argon2.verify(user.password, password);
    if (!isMatching) {
      console.log("🔴 Password doesn't match");
      return res
        .status(401)
        .json({ message: "L'email et le mot de passe ne correspondent pas" });
    }

    //Générer les tokens
    const { accessToken, refreshToken } = generateAuthentificationTokens(user);
    await saveRefreshToken(user, refreshToken);

    //Préparer les données utilisateur  à renvoyer
    const userData = {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
    };

    //Envoyer la réponse
    setTokensInCookies(res, accessToken, refreshToken);
    res.json({ accessToken, refreshToken, user: userData });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Erreur lors de la connexion de l'utilisateur." });
  }
}

export async function logoutUser(req: Request, res: Response) {
  try {
    //Supprimer le cookie contenant l'accessToken' : on remplace le cookie par deleted avec une durée de vie de 1000ms(1s)
    res.cookie("accessToken", "DELETED", { maxAge: 1000 });

    //Supprimer le cookie contemant le refreshToken : même méthode que pour l'accessToken.
    res.cookie("refreshToken", "DELETED", { maxAge: 1000 });

    //Réponse de succes
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Erreur lors de la deconexion de l'utilisateur." });
  }
}

export async function getProfile(req: Request, res: Response) {
  // On récupère l'id de l'utilisateur grace au middleware checkRoles
  const userId = req.userId;
  // on cherche l'utilisateur dans le BDD
  /*SQL : 
  SELECT id, username, email, created_at, updated_at
  FROM user
  WHERE id = $1, [id]
  */
  const user = await prisma.user.findUnique({
    where: { id: userId },
    omit: { password: true },
  });

  if (!user) {
    return res
      .status(401)
      .json({ message: "L'utilisateur n'a pas été trouvé" });
  }

  //Réponse
  res.json(user);
}

export async function refreshTokens(req: Request, res: Response) {
  //Valider le refreshToken
  const refreshTokenBodySchema = z.object({
    refreshToken: z.string(),
  });
  try {
    // Récupérer le `refresh token` depuis le body de la requête
    const { refreshToken } = await refreshTokenBodySchema.parseAsync(req.body);

    if (!refreshToken) {
      return res
        .status(401)
        .json({ message: "L'utilisateur n'a pas été trouvé" });
    }

    // Récupérer le `refresh token` associé en base de données
    /*SQL
    SELECT * FROM refresh_token
    JOIN "user" ON "user".id = refresh_token.user_id
    WHERE token = $1, [refreshToken];
    */
    const storedRefreshToken = await prisma.refreshToken.findFirst({
      where: { token: refreshToken },
      include: { user: true }, // jointure
    });
    if (!storedRefreshToken) {
      return res.status(401).json({ message: "Le token n'existe pas" });
    }

    // Vérifier la validité du token
    if (storedRefreshToken.expires_at < new Date()) {
      return res.status(401).json({ message: "Le token a expiré" });
    }

    // Récupérer l'utilisateur associé au `refresh token` en BDD
    const user = storedRefreshToken.user;
    if (!user) {
      return res
        .status(401)
        .json({ message: "L'utilisateur n'a pas été trouvé" });
    }

    // Générer un `access token` et un `refresh token`, de la même manière que sur la route `POST /auth/login`. Et enregistrement en BDD
    const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
      generateAuthentificationTokens(user);
    await saveRefreshToken(user, newRefreshToken);

    // Supprimer l'ancien `refresh token` tout juste utilisé de la BDD
    /* SQL :
    DELETE FROM refreshToken WHERE id = $1, [storedRefreshToken.id]*/
    await prisma.refreshToken.delete({ where: { id: storedRefreshToken.id } });

    // Renvoyer les tokens via le corps de la réponse
    setTokensInCookies(res, newAccessToken, newRefreshToken);

    res.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Erreur lors de la deconexion de l'utilisateur." });
  }
}
