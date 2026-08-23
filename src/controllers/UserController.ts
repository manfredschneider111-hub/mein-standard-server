import { Request, Response } from "express";
import { UserService } from "../services/UserService";

export class UserController {

    constructor(
        private readonly userService: UserService
    ) {}

    public getUsers(
        req: Request,
        res: Response
    ): void {

        const users = this.userService.getUsers();

        res.json(users);
    }

    public getUserById(
        req: Request,
        res: Response
    ): void {

        const id = Number(req.params.id);

        const user =
            this.userService.getUserById(id);

        if (!user) {
            res.status(404).json({
                message: "Benutzer nicht gefunden"
            });

            return;
        }

        res.json(user);
    }

    public createUser(
        req: Request,
        res: Response
    ): void {

        const { name, email } = req.body;

        if (!name || !email) {
            res.status(400).json({
                message: "Name und E-Mail sind erforderlich"
            });

            return;
        }

        const user =
            this.userService.createUser(
                name,
                email
            );

        res.status(201).json(user);
    }

    public updateUser(
        req: Request,
        res: Response
    ): void {

        const id = Number(req.params.id);
        const { name, email } = req.body;

        const user =
            this.userService.updateUser(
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
    }

    public deleteUser(
        req: Request,
        res: Response
    ): void {

        const id = Number(req.params.id);

        const deleted =
            this.userService.deleteUser(id);

        if (!deleted) {
            res.status(404).json({
                message: "Benutzer nicht gefunden"
            });

            return;
        }

        res.status(204).send();
    }
}