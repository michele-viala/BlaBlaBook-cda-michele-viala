import express from "express";
import cookieParser from "cookie-parser";
import { router } from "./routers/index.ts";
import cors from "cors";
import { config } from "../config.ts";
import { globalErrorHandler } from "./middlewares/global-error-handler.ts";
import { notFoundMiddleware } from "./middlewares/not-found-middleware.ts";

export const app = express();

app.use(express.json());

app.use(cors({ origin: config.allowedOrigin, credentials: true }));

app.use(cookieParser());

app.use("/api/", router);

app.use(notFoundMiddleware);

app.use(globalErrorHandler);
