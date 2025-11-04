import express from "express";
import { router } from "./routers/index.ts";
import cors from "cors";
import { config } from "../config.ts";

export const app = express();

app.use(express.json());

app.use(cors({ origin: config.allowedOrigin, credentials: true }));

app.use("/api/",router);



