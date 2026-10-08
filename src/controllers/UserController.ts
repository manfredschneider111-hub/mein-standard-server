import { Request, Response } from "express";
import { UserValidator } from "../validators/UserValidator";

import { UserService } from "../services/UserService";

import { IdValidator } from "../validators/IdValidator";

export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly userValidator: UserValidator,
    private readonly idValidator: IdValidator
  ) {}
  public async getUsers(req: Request, res: Response): Promise<void> {
    const users = await this.userService.getUsers();
    res.json(users);
  }

  // GET /users/:id
  public async getUserById(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);
    const user = await this.userService.getUserById(id);
    res.json(user);
  }

  // POST /users
  public async createUser(req: Request, res: Response): Promise<void> {
    const { name, email, password } = this.userValidator.validate(
      req.body.name,
      req.body.email,
      req.body.password
    );

    //const password = req.body.password;
    const user = await this.userService.createUser(name, email, password);

    res.status(201).json(user);
  }
  // PUT /user
  public async updateUser(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    const { name, email } = this.userValidator.validateUpdate(
      req.body.name,
      req.body.email
    );

    const user = await this.userService.updateUser(id, name, email);

    res.json(user);
  }
  // PATCH /users/:id/password
  public async changePassword(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    const password = this.userValidator.validatePassword(req.body.password);

    await this.userService.changePassword(id, password);

    res.status(204).send();
  }
  // DELETE /users/:id
  public async deleteUser(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    await this.userService.deleteUser(id);

    res.status(204).send();
  }
}
