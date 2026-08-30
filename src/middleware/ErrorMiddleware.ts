import { Request, Response, NextFunction } from "express";

import { AppError } from "../errors/AppError";

export class ErrorMiddleware {
  public static handle(
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
  ): void {
    console.error("Serverfehler:", error);

    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        status: error.statusCode,
        code: error.code,
        message: error.message,
      });

      return;
    }

    res.status(500).json({
      status: 500,
      code: "INTERNAL_SERVER_ERROR",
      message: "Interner Serverfehler",
    });
  }
}
