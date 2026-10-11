import { Router } from "express";

import { AuthController } from "../controllers/AuthController";
import { asyncHandler } from "../middleware/AsyncHandler";

import { AuthMiddleware } from "../middleware/AuthMiddleware";

export class AuthRoutes {
  public readonly router: Router;

  constructor(
    private readonly authController: AuthController,
    private readonly authMiddleware: AuthMiddleware
  ) {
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

    // GET /login/me
    this.router.get(
      "/me",
      (req, res, next) => this.authMiddleware.authenticate(req, res, next),
      asyncHandler(this.authController.getCurrentUser.bind(this.authController))
    );
  }
}
