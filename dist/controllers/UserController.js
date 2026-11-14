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
        const { firstName, lastName, email, password } = this.userValidator.validate(req.body.firstName, req.body.lastName, req.body.email, req.body.password);
        const user = await this.userService.createUser(firstName, lastName, email, password);
        res.status(201).json(user);
    }
    // PUT /users/:id
    async updateUser(req, res) {
        const id = this.idValidator.validate(req.params.id);
        const { firstName, lastName, email } = this.userValidator.validateUpdate(req.body.firstName, req.body.lastName, req.body.email);
        const user = await this.userService.updateUser(id, firstName, lastName, email);
        res.json(user);
    }
    // PATCH /users/:id/password
    async changePassword(req, res) {
        const id = this.idValidator.validate(req.params.id);
        const password = this.userValidator.validatePassword(req.body.password);
        await this.userService.changePassword(id, password);
        res.status(204).send();
    }
    // PATCH /users/:id/status
    async updateUserStatus(req, res) {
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
    async deleteUser(req, res) {
        const id = this.idValidator.validate(req.params.id);
        await this.userService.deleteUser(id);
        res.status(204).send();
    }
}
exports.UserController = UserController;
