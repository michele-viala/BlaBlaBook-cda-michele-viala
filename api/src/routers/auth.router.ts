import { Router} from "express";
import * as authController from "../controllers/auth.controller.ts";

export const router = Router();

//route publique
router.post("/auth/register", authController.registerUser);
router.post("/auth/login", authController.loginUser);
router.post("/auth/logout", authController.LogoutUser);

//route privé
router.get("/profile", authController.getProfile)
