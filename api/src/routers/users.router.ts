import { Router } from "express";
import * as userController from "../controllers/users.controller.ts"

export const router = Router();

//Routes pour récupérer 1 ou plusieurs utilisteurs 
router.get("/users", userController.getAllUsers);
router.get("/users/:id", userController.getOneUser);

//routes pour récupérer 1 ou plusieurs livre d'une bibliothèque d'un utilisateur 
router.get("/users/:id/books", userController.getUserBooks);