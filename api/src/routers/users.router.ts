import { Router } from "express";
import * as userController from "../controllers/users.controller.ts"

export const usersRouter = Router();

//Routes pour récupérer 1 ou plusieurs utilisteurs 
usersRouter.get("/users", userController.getAllUsers);
usersRouter.get("/users/:id", userController.getOneUser);

//routes pour récupérer 1 ou plusieurs livre d'une bibliothèque d'un utilisateur 
usersRouter.get("/users/:userId/books", userController.getUserBooks);
usersRouter.get("/users/:userId/books/:bookId", userController.getUserBook);