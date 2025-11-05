import type { Request, Response } from "express";
import { prisma } from "../models/index.ts";
import z   from "zod";
import { generateAuthentificationTokens, saveRefreshToken, setTokensInCookies } from "../lib/tokens.ts";

const passwordZodSchema = z
  .string()
  .min(8, "password should be at least 8 caracters")
  .regex(/[a-z]/, "password should contain a lowercased caracter")
  .regex(/[A-Z]/, "password should contain an uppercased caracter")
  .regex(/[0-9]/, "password should contain a number")
  .regex(/[!@#$%^&*]/, "password should contain of of these special caracter : ! @ # $ % ^ & *");

export async function registerUser(req : Request, res : Response) {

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

    //Générer les tokens
    const {accessToken, refreshToken} = generateAuthentificationTokens(newUser);
    await saveRefreshToken(newUser, refreshToken);


    // Réponse
    setTokensInCookies(res, accessToken, refreshToken);
    res
    .status(201)
    .json({
      message : "Utilisateur créé avec succès",
      user: {id : newUser.id, username : newUser.username ,email : newUser.email, accessToken, refreshToken}
    });

  } catch (error) {
    console.error(error);
    res.status(500)
    .json({ message: "Erreur lors de la création de l'utilisateur." });
  }
};

export async function loginUser (req: Request, res : Response) {

  //Valider les input avec le schema zod
  const loginUserSchema = z.object({
    email: z.email(),
    password : z.string()
  });
  const {email, password} = await loginUserSchema.parseAsync(req.body);
  
  //Récupérer l'utilisateur
  /* SQL :
  SELECT* FROM "User" WHERE "email" = $1 LIMIT 1, [email]*/
  const user = await prisma.user.findFirst({where: {email}});
  
  try {
    //Vérifier que le l'utilisateur existe
    if (!user) {
      return res
        .status(401)
        .json({message :"L'email et le mot de passe ne correspondent pas"});
    }

    //Vérifier que les mots de passe correspondent
    const isMatching = (user.password === password); // /!\ à modifier avec argon
    if(!isMatching){
      return res
        .status(401)
        .json({message :"L'email et le mot de passe ne correspondent pas"});
    }

  //Générer les tokens
    const {accessToken, refreshToken} = generateAuthentificationTokens(user);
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
    res.json({accessToken, refreshToken, user : userData});
  } catch (error) {
    console.error(error);
    res.status(500)
    .json({ message: "Erreur lors de la connexion de l'utilisateur." });
  }
};

export async function logoutUser(req: Request, res: Response) {
  try 
    {//Supprimer le cookie contenant l'accessToken' : on remplace le cookie par deleted avec une durée de vie de 1000ms(1s)
    res.cookie("accessToken", "DELETED", {maxAge:1000});
    //Supprimer le cookie contemant le refreshToken : même méthode que pour l'accessToken.
    res.cookie("refreshToken", "DELETED", {maxAge: 1000});
    //Réponse de succes
    res.status(204).send();
} catch (error) {
    console.error(error);
    res.status(500)
    .json({ message: "Erreur lors de la deconexion de l'utilisateur." });
}
};

export async function getProfile (req :Request, res: Response) {
  // On récupère l'id de l'utilisateur grace au middleware checkRoles
  const userId = req.userId;
  // on cherche l'utilisateur dans le BDD
  /*SQL : 
  SELECT id, username, email, created_at, updated_at
  FROM user
  WHERE id = userId;
  */
  const user = await prisma.user.findUnique({
    where: {id: userId},
    omit :{password: true}
  });

  //Réponse
  res.json(user);
}