import { Request, Response } from "express";

import { AuthService } from "../services/AuthService";
import { AuthValidator } from "../validators/AuthValidator";

export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authValidator: AuthValidator
  ) {}

  // POST /login
  public async login(req: Request, res: Response): Promise<void> {
    const { email, password } = this.authValidator.validate(
      req.body.email,
      req.body.password
    );

    const user = await this.authService.login(email, password);

    res.json(user);
  }

  // GET /login/me
  public async getCurrentUser(req: Request, res: Response): Promise<void> {
    const userId = (req as Request & { userId?: number }).userId;

    if (userId === undefined) {
      res.status(401).json({
        message: "Benutzer nicht authentifiziert",
        code: "INVALID_TOKEN",
      });
      return;
    }

    const user = await this.authService.getCurrentUser(userId);

    res.json(user);
  }
}
