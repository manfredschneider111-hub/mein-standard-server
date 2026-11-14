"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Container = void 0;
const Database_1 = require("../database/Database");
const PostgresUserRepository_1 = require("../repositories/PostgresUserRepository");
const UserService_1 = require("../services/UserService");
const AuthService_1 = require("../services/AuthService");
const UserController_1 = require("../controllers/UserController");
const AuthController_1 = require("../controllers/AuthController");
const UserRoutes_1 = require("../routes/UserRoutes");
const AuthRoutes_1 = require("../routes/AuthRoutes");
const UserValidator_1 = require("../validators/UserValidator");
const AuthValidator_1 = require("../validators/AuthValidator");
const IdValidator_1 = require("../validators/IdValidator");
const AuthMiddleware_1 = require("../middleware/AuthMiddleware");
class Container {
    constructor() {
        this.database = new Database_1.Database();
        // Repository
        this.userRepository = new PostgresUserRepository_1.PostgresUserRepository(this.database);
        // Validator
        this.userValidator = new UserValidator_1.UserValidator();
        this.authValidator = new AuthValidator_1.AuthValidator();
        this.idValidator = new IdValidator_1.IdValidator();
        this.authMiddleware = new AuthMiddleware_1.AuthMiddleware();
        // Services
        this.userService = new UserService_1.UserService(this.userRepository);
        this.authService = new AuthService_1.AuthService(this.userRepository);
        // Controller
        this.userController = new UserController_1.UserController(this.userService, this.userValidator, this.idValidator);
        this.authController = new AuthController_1.AuthController(this.authService, this.authValidator);
        // Routes
        this.userRoutes = new UserRoutes_1.UserRoutes(this.userController, this.authMiddleware);
        this.authRoutes = new AuthRoutes_1.AuthRoutes(this.authController, this.authMiddleware);
    }
}
exports.Container = Container;
