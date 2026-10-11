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
    const { firstName, lastName, email, password } =
      this.userValidator.validate(
        req.body.firstName,
        req.body.lastName,
        req.body.email,
        req.body.password
      );

    const user = await this.userService.createUser(
      firstName,
      lastName,
      email,
      password
    );

    res.status(201).json(user);
  }

  // PUT /users/:id
  public async updateUser(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    const { firstName, lastName, email } = this.userValidator.validateUpdate(
      req.body.firstName,
      req.body.lastName,
      req.body.email
    );

    const user = await this.userService.updateUser(
      id,
      firstName,
      lastName,
      email
    );

    res.json(user);
  }

  // PATCH /users/:id/password
  public async changePassword(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    const password = this.userValidator.validatePassword(req.body.password);

    await this.userService.changePassword(id, password);

    res.status(204).send();
  }

  // PATCH /users/:id/status
  public async updateUserStatus(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    const status = req.body.status;

    if (status !== "aktiv" && status !== "inaktiv") {
      res.status(400).json({
        message: "Status muss 'aktiv' oder 'inaktiv' sein",
      });
      return;
    }

    const user = await this.userService.updateUserStatus(id, status);

    res.json(user);
  }

  // DELETE /users/:id
  public async deleteUser(req: Request, res: Response): Promise<void> {
    const id = this.idValidator.validate(req.params.id);

    await this.userService.deleteUser(id);

    res.status(204).send();
  }
}
