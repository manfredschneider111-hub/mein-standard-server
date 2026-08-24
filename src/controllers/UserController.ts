import {
    Request,
    Response,
    NextFunction
} from "express";

import { UserService } from "../services/UserService";

export class UserController {

    constructor(
        private readonly userService: UserService
    ) {}

    // GET /users
    public async getUsers(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {

        try {

            const users =
                await this.userService.getUsers();

            res.json(users);

        } catch (error) {

            next(error);
        }
    }

    // GET /users/:id
    public async getUserById(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {

        try {

            const id = Number(req.params.id);

            const user =
                await this.userService.getUserById(id);

            if (!user) {

                res.status(404).json({
                    message: "Benutzer nicht gefunden"
                });

                return;
            }

            res.json(user);

        } catch (error) {

            next(error);
        }
    }

    // POST /users
    public async createUser(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {

        try {

            const { name, email } = req.body;

            if (!name || !email) {

                res.status(400).json({
                    message:
                        "Name und E-Mail sind erforderlich"
                });

                return;
            }

            const user =
                await this.userService.createUser(
                    name,
                    email
                );

            res.status(201).json(user);

        } catch (error) {

            next(error);
        }
    }

    // PUT /users/:id
    public async updateUser(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {

        try {

            const id = Number(req.params.id);

            const { name, email } = req.body;

            if (!name || !email) {

                res.status(400).json({
                    message:
                        "Name und E-Mail sind erforderlich"
                });

                return;
            }

            const user =
                await this.userService.updateUser(
                    id,
                    name,
                    email
                );

            if (!user) {

                res.status(404).json({
                    message: "Benutzer nicht gefunden"
                });

                return;
            }

            res.json(user);

        } catch (error) {

            next(error);
        }
    }

    // DELETE /users/:id
    public async deleteUser(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {

        try {

            const id = Number(req.params.id);

            const deleted =
                await this.userService.deleteUser(id);

            if (!deleted) {

                res.status(404).json({
                    message: "Benutzer nicht gefunden"
                });

                return;
            }

            res.status(204).send();

        } catch (error) {

            next(error);
        }
    }
}