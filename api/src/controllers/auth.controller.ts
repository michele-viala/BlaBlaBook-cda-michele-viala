import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import z from "zod";

const passwordZodSchema = z
  .string()
  .min(8, "password should be at least 8 caracters")
  .regex(/[a-z]/, "password should contain a lowercased caracter")
  .regex(/[A-Z]/, "password should contain an uppercased caracter")
  .regex(/[0-9]/, "password should contain a number")
  .regex(/[!@#$%^&*]/, "password should contain of of these special caracter : ! @ # $ % ^ & *");

export async function registerUser(req : Request,res : Response) {

  //Valider les input avec le schema zod
  const registerUserSchema = z.object({
    username: z.string().min(1),
    email: z.email(),
    password : passwordZodSchema,
    confirmPassword: passwordZodSchema
  });

  const {username, email, password, confirmPassword} = await registerUserSchema.parseAsync(req.body);

  //Vérification que tous les champs sont renseignés
  if (!username || !email || !password || !confirmPassword)  {
    return res
    .status(400)
    .json({message : "Tous les champs sont requis"});
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Les mots de passe ne correspondent pas." });
  }

  try {
    // Vérification que l'utilisateur n'existe pas déjà
    /* SQL :
    SELECT * FROM "User" WHERE email = $1 LIMIT 1, [email] */
    const existingUser = await prisma.user.findUnique({
      where: {email}
    });

    if (existingUser) {
      return res
      .status(400)
      .json({message :"Cet email est déjà enregistré par un utilisateur"});
    }

    // Création d'un nouvel utilisateur
    /*SQL :
    INSERT INTO "User" ("username", "email", "password")
    VALUES ($1, $2, $3)
    RETURNING *, [username, email, password];*/

    const newUser = await prisma.user.create({
      data : {
        username,
        email,
        password, // /!\ Il faudra haché le mot de passe
      },
    });

    // Réponse
    res
    .status(201)
    .json({
      message : "Utilisateur créé avec succès",
      user: {id : newUser.id, username : newUser.username ,email : newUser.email}
    });

  } catch (error) {
    console.error(error);
    res.status(500)
    .json({ message: "Erreur lors de la création de l'utilisateur." });
  }
};