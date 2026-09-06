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
}
