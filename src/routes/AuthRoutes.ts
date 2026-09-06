import { Router } from "express";

import { AuthController } from "../controllers/AuthController";
import { asyncHandler } from "../middleware/AsyncHandler";

export class AuthRoutes {
  public readonly router: Router;

  constructor(private readonly authController: AuthController) {
    this.router = Router();

    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    console.log("AuthRoutes: Routen werden initialisiert");

    // POST /login
    this.router.post(
      "/",
      asyncHandler(this.authController.login.bind(this.authController))
    );
  }
}
