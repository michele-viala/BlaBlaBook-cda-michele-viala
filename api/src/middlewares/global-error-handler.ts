import type { NextFunction, Request, Response } from "express";
import { prettifyError, ZodError } from "zod";
import { HttpClientError } from "../lib/error.ts";

//Ce middleware est appelé si une erreur est levée dans une controleur. Il est importer dans app.ts.


export function globalErrorHandler(error: Error, _req: Request, res: Response, _next: NextFunction) {
  
  // Si ZodError => 422 (Unprocessable Entity) : données invalides ou incompréhensible
  if (error instanceof ZodError) {
    res.status(422).json({ status: 422, error: prettifyError(error) });
    return;
  }
  
  // Si HttpClientError => Code associé
  if (error instanceof HttpClientError) {
    res.status(error.status).json({ status: error.status, error: error.message });
    return;
  }

  // Répondre au client
  res.status(500).json({ status: 500, error: "Unexpected Server Error" });
}