"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
class AuthController {
    constructor(authService, authValidator) {
        this.authService = authService;
        this.authValidator = authValidator;
    }
    // POST /login
    async login(req, res) {
        const { email, password } = this.authValidator.validate(req.body.email, req.body.password);
        const user = await this.authService.login(email, password);
        res.json(user);
    }
}
exports.AuthController = AuthController;
