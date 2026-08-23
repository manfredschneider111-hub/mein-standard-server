import { UserRepository } from "../repositories/UserRepository";
import { UserService } from "../services/UserService";
import { UserController } from "../controllers/UserController";
import { UserRoutes } from "../routes/UserRoutes";

export class Container {

    public readonly userRepository: UserRepository;
    public readonly userService: UserService;
    public readonly userController: UserController;
    public readonly userRoutes: UserRoutes;

    constructor() {

        this.userRepository =
            new UserRepository();

        this.userService =
            new UserService(
                this.userRepository
            );

        this.userController =
            new UserController(
                this.userService
            );

        this.userRoutes =
            new UserRoutes(
                this.userController
            );
    }
}