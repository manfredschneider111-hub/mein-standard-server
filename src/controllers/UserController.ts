import { Request, Response, NextFunction } from "express";
import { UserService } from "../services/UserService";

export class UserController {

    constructor(
        private readonly userService: UserService
    ) {}

public async getUsers(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {
    try {
        const users = await this.userService.getUsers();
        res.json(users);
    } catch (error) {
        next(error);
    }
}
 public async getUserById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try{
        const id = Number(req.params.id);
        const user = await this.userService.getUserById(id);
        if (!user) {
            res.status(404).json({
                message: "Benutzer nicht gefunden"
            });
            return;
        }
        res.json(user);
    }catch(error){
        next(error)
    }
}

    public createUser( req: Request, res: Response, next: NextFunction): void {
        try{
            const { name, email } = req.body;
            if (!name || !email) {
                res.status(400).json({
                    message: "Name und E-Mail sind erforderlich"
                });
                return;
            }
            const user = this.userService.createUser(name, email );
            res.status(201).json(user);
        }catch(error){
            next(error)
        }
    }

    public updateUser(req: Request, res: Response, next:NextFunction): void {
        try{
            const id = Number(req.params.id);
            const { name, email } = req.body;
            const user =this.userService.updateUser( id, name, email);
            if (!user) {
                res.status(404).json({
                    message: "Benutzer nicht gefunden"
                });
                return;
            }
            res.json(user);
        }catch(error){
            next(error);
        }
    }

    public deleteUser(req: Request, res: Response): void {
        try{
            const id = Number(req.params.id);
            const deleted = this.userService.deleteUser(id);
            if (!deleted) {
                res.status(404).json({
                    message: "Benutzer nicht gefunden"
                });
                return;
            }
            res.status(204).send();
        }catch(error){
            
        }
    }
}