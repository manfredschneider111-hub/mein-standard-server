"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
class UserController {
    constructor(userService, userValidator, idValidator) {
        this.userService = userService;
        this.userValidator = userValidator;
        this.idValidator = idValidator;
    }
    async getUsers(req, res) {
        const users = await this.userService.getUsers();
        res.json(users);
    }
    // GET /users/:id
    async getUserById(req, res) {
        const id = this.idValidator.validate(req.params.id);
        const user = await this.userService.getUserById(id);
        res.json(user);
    }
    // POST /users
    async createUser(req, res) {
        const { name, email, password } = this.userValidator.validate(req.body.name, req.body.email, req.body.password);
        //const password = req.body.password;
        const user = await this.userService.createUser(name, email, password);
        res.status(201).json(user);
    }
    // PUT /user
    async updateUser(req, res) {
        const id = this.idValidator.validate(req.params.id);
        const { name, email, password } = this.userValidator.validate(req.body.name, req.body.email, req.body.password);
        const user = await this.userService.updateUser(id, name, email);
        res.json(user);
    }
    // DELETE /users/:id
    async deleteUser(req, res) {
        const id = this.idValidator.validate(req.params.id);
        await this.userService.deleteUser(id);
        res.status(204).send();
    }
}
exports.UserController = UserController;
