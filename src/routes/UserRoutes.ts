import { Router } from "express";
import { UserController } from "../controllers/UserController";

export class UserRoutes {

    public readonly router: Router;

    constructor(
        private readonly userController: UserController) {
        this.router = Router();

        this.initializeRoutes();
    }

    private initializeRoutes(): void {

        this.router.get(
            "/",
            this.userController.getUsers.bind(
                this.userController
            )
        );

        this.router.get(
            "/:id",
            this.userController.getUserById.bind(
                this.userController
            )
        );

        this.router.post(
            "/",
            this.userController.createUser.bind(
                this.userController
            )
        );

        this.router.put(
            "/:id",
            this.userController.updateUser.bind(
                this.userController
            )
        );

        this.router.delete(
            "/:id",
            this.userController.deleteUser.bind(
                this.userController
            )
        );
    }
}