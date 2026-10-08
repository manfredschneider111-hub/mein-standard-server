import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/Config";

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
      console.log("Token erhalten:", token);
      console.log("JWT_SECRET Länge:", config.jwt_secret.length);
      const payload = jwt.verify(token, config.jwt_secret);

      console.log("JWT gültig:", payload);

      next();
    } catch {
      res.status(401).json({
        message: "Ungültiger oder abgelaufener Token",
        code: "INVALID_TOKEN",
      });
    }
  }
}
