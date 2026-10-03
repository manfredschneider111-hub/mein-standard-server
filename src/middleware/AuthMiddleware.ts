import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export class AuthMiddleware {
  public authenticate(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      res.status(401).json({
        message: "Authentifizierung erforderlich",
      });
      return;
    }

    const [scheme, token] = authHeader.split(" ");

    if (scheme !== "Bearer" || !token) {
      res.status(401).json({
        message: "Ungültiger Authorization-Header",
      });
      return;
    }

    try {
      jwt.verify(token, process.env.JWT_SECRET!);

      next();
    } catch {
      res.status(401).json({
        message: "Ungültiges oder abgelaufenes Token",
      });
    }
  }
}
