import { Router} from "express";
import * as authController from "../controllers/auth.controller.ts";
import { checkRoles } from "../middlewares/acces-control-middleware.ts";
import rateLimit from "express-rate-limit";
export const router = Router();

const limiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 10                  // Limit each IP to 10 requests per `window` (here, per minute)
  });

//route publique
router.post("/register", authController.registerUser);
router.post("/login", limiter, authController.loginUser);
router.post("/refresh", authController.refreshTokens);
router.post("/logout", authController.logoutUser);

//route privé
router.get("/profile", checkRoles(["member", "admin"]),authController.getProfile)
