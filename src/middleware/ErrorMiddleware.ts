import { Request, Response, NextFunction } from "express";

export class ErrorMiddleware {

    public static handle(
        error: Error,
        req: Request,
        res: Response,
        next: NextFunction
    ): void {

        console.error("Serverfehler:", error);

        res.status(500).json({
            message: "Interner Serverfehler"
        });
    }
}