import { Router } from "express";

import { router as authRouter} from "./auth.router.ts";

export const router = Router();

router.use(authRouter);