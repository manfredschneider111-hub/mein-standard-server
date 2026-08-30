import {Request, Response, NextFunction} from "express";
import { UserValidator } from "../validators/UserValidator";

import { UserService } from "../services/UserService";

export class UserController {

   constructor(
    private readonly userService: UserService,
    private readonly userValidator: UserValidator
) {}
    public async getUsers(
        req: Request,
        res: Response
    ): Promise<void> {
        const users = await this.userService.getUsers();
        res.json(users);
    }

    // GET /users/:id
    public async getUserById(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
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
    }

    // POST /users
    public async createUser(
    req: Request,
    res: Response
): Promise<void> {

    const { name, email } = req.body;

    const errors =
        this.userValidator.validateCreate(
            name,
            email
        );

    if (errors.length > 0) {

        res.status(400).json({
            message: "Ungültige Eingabe",
            errors
        });

        return;
    }

    const user =
        await this.userService.createUser(
            name,
            email
        );

    res.status(201).json(user);
}

    // PUT /users/:id
    public async updateUser(
    req: Request,
    res: Response
): Promise<void> {

    const id = Number(req.params.id);

    const { name, email } = req.body;

    const errors =
        this.userValidator.validateUpdate(
            name,
            email
        );

    if (errors.length > 0) {

        res.status(400).json({
            message: "Ungültige Eingabe",
            errors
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
}

    // DELETE /users/:id
    public async deleteUser(
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> {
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
    }
}