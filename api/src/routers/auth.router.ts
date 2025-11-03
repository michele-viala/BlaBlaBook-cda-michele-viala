import { Router} from "express";
import * as authController from "../controllers/auth.controller.ts";

export const router = Router();

//route publique
router.post("/register", authController.registerUser);
//router.post("/login", authController.loginUser);
//router.post("/logout", authController.LogoutUser);

//route privé
//router.get("/profile", authController.getProfile)
