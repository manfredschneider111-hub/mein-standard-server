import { Router } from "express";

import { UserController } from "../controllers/UserController";

import { asyncHandler } from "../middleware/AsyncHandler";
import { AuthMiddleware } from "../middleware/AuthMiddleware";

export class UserRoutes {
  public readonly router: Router;

  constructor(
    private readonly userController: UserController,
    private readonly authMiddleware: AuthMiddleware
  ) {
    this.router = Router();

    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    console.log("UserRoutes: Routen werden initialisiert");

    // GET /users
    this.router.get(
      "/",
      (req, res, next) => this.authMiddleware.authenticate(req, res, next),
      asyncHandler(this.userController.getUsers.bind(this.userController))
    );

    // GET /users/:id
    this.router.get(
      "/:id",
      asyncHandler(this.userController.getUserById.bind(this.userController))
    );

    // POST /users
    this.router.post(
      "/",
      asyncHandler(this.userController.createUser.bind(this.userController))
    );

    // PUT /users/:id
    this.router.put(
      "/:id",
      asyncHandler(this.userController.updateUser.bind(this.userController))
    );

    // DELETE /users/:id
    this.router.delete(
      "/:id",
      asyncHandler(this.userController.deleteUser.bind(this.userController))
    );
  }
}
