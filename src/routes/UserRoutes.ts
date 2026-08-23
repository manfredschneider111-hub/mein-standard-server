import { Router } from "express";
import { UserController } from "../controllers/UserController";

export class UserRoutes {

    public readonly router: Router;

    constructor(
        private readonly userController: UserController
    ) {
        this.router = Router();

        this.initializeRoutes();
    }

    private initializeRoutes(): void {

    // GET /users
    this.router.get(
        "/",
        this.userController.getUsers.bind(
            this.userController
        )
    );

    // GET /users/:id
    this.router.get(
        "/:id",
        this.userController.getUserById.bind(
            this.userController
        )
    );

    // POST /users
    this.router.post(
        "/",
        this.userController.createUser.bind(
            this.userController
        )
    );

    // PUT /users/:id
    this.router.put(
        "/:id",
        this.userController.updateUser.bind(
            this.userController
        )
    );

    // DELETE /users/:id
    this.router.delete(
        "/:id",
        this.userController.deleteUser.bind(
            this.userController
        )
    );
}
}