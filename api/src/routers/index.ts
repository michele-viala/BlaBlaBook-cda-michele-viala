import { Router } from "express"

import {usersRouter} from "../routers/users.router.ts";

export const router = Router();

router.use(usersRouter);