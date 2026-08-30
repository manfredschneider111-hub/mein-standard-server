import { Database } from "../database/Database";
import { PostgresUserRepository }
    from "../repositories/PostgresUserRepository";
import { UserService }
    from "../services/UserService";
import { UserController }
    from "../controllers/UserController";
import { UserRoutes }
    from "../routes/UserRoutes";
    import { UserValidator }
    from "../validators/UserValidator";

export class Container {

    public readonly database: Database;

    public readonly userRepository: PostgresUserRepository;
    public readonly userValidator: UserValidator;
    public readonly userService: UserService;
    public readonly userController: UserController;
    public readonly userRoutes: UserRoutes;

    constructor() {

        this.database =
            new Database();

        this.userRepository =
            new PostgresUserRepository(
                this.database
            );

        this.userService =
            new UserService(
                this.userRepository
            );

 this.userController =
    new UserController(
        this.userService,
        this.userValidator=new UserValidator()
    );
        this.userRoutes =
            new UserRoutes(
                this.userController
            );
    }
}