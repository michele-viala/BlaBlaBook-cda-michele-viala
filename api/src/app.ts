import express from "express";
import { router } from "./routers/index.ts";

export const app = express();

app.use(router);

