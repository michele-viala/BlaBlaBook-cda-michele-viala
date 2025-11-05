import { Router} from "express";
import * as authController from "../controllers/auth.controller.ts";
import { checkRoles } from "../middlewares/acces-control-middleware.ts";

export const router = Router();

//route publique
router.post("/register", authController.registerUser);
router.post("/login", authController.loginUser);
router.post("/refresh", authController.refreshTokens);
router.post("/logout", authController.logoutUser);

//route privé
router.get("/profile", checkRoles(["member", "admin"]),authController.getProfile)
