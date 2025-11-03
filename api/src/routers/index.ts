import { Router } from "express";
import { router as authRouter} from "./auth.router.ts";
import {usersRouter} from "../routers/users.router.ts";

export const router = Router();

router.use("/auth/",authRouter);
router.use(usersRouter);
