import { Database } from "../database/Database";

import { PostgresUserRepository } from "../repositories/PostgresUserRepository";

import { UserService } from "../services/UserService";
import { AuthService } from "../services/AuthService";

import { UserController } from "../controllers/UserController";
import { AuthController } from "../controllers/AuthController";

import { UserRoutes } from "../routes/UserRoutes";
import { AuthRoutes } from "../routes/AuthRoutes";

import { UserValidator } from "../validators/UserValidator";
import { AuthValidator } from "../validators/AuthValidator";
import { IdValidator } from "../validators/IdValidator";

import { AuthMiddleware } from "../middleware/AuthMiddleware";

export class Container {
  public readonly database: Database;

  public readonly userRepository: PostgresUserRepository;

  public readonly userValidator: UserValidator;
  public readonly authValidator: AuthValidator;
  public readonly idValidator: IdValidator;

  public readonly userService: UserService;
  public readonly authService: AuthService;

  public readonly authMiddleware: AuthMiddleware;

  public readonly userController: UserController;
  public readonly authController: AuthController;

  public readonly userRoutes: UserRoutes;
  public readonly authRoutes: AuthRoutes;

  constructor() {
    this.database = new Database();

    // Repository
    this.userRepository = new PostgresUserRepository(this.database);

    // Validator
    this.userValidator = new UserValidator();

    this.authValidator = new AuthValidator();

    this.idValidator = new IdValidator();

    this.authMiddleware = new AuthMiddleware();
    // Services
    this.userService = new UserService(this.userRepository);

    this.authService = new AuthService(this.userRepository);

    // Controller
    this.userController = new UserController(
      this.userService,
      this.userValidator,
      this.idValidator
    );

    this.authController = new AuthController(
      this.authService,
      this.authValidator
    );

    // Routes
    this.userRoutes = new UserRoutes(this.userController, this.authMiddleware);

    this.authRoutes = new AuthRoutes(this.authController, this.authMiddleware);
  }
}
