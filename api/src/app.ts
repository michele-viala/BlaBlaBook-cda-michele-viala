import express from "express";
import { router } from "./routers/index.ts";
import { prisma } from "./models/index.ts";

export const app = express();

app.use("/api",router);



