import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/Config";

interface AuthenticatedRequest extends Request {
  userId?: number;
}

export class AuthMiddleware {
  public authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({
        message: "Nicht autorisiert",
        code: "MISSING_TOKEN",
      });
      return;
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
      res.status(401).json({
        message: "Ungültiger Authorization-Header",
        code: "INVALID_TOKEN",
      });
      return;
    }

    try {
      const payload = jwt.verify(token, config.jwt_secret);

      if (typeof payload === "string" || typeof payload.id !== "number") {
        res.status(401).json({
          message: "Ungültiger Token-Inhalt",
          code: "INVALID_TOKEN",
        });
        return;
      }

      (req as AuthenticatedRequest).userId = payload.id;

      next();
    } catch {
      res.status(401).json({
        message: "Ungültiger oder abgelaufener Token",
        code: "INVALID_TOKEN",
      });
    }
  }
}
