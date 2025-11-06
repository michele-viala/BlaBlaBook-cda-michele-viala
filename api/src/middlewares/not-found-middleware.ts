import type { Request } from "express";
import { NotFoundError } from "../lib/error.ts";

//gère les routes non trouvées.
export const notFoundMiddleware = (req: Request) => {
  throw new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`);
};