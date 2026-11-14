"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRoutes = void 0;
const express_1 = require("express");
const AsyncHandler_1 = require("../middleware/AsyncHandler");
class AuthRoutes {
    constructor(authController, authMiddleware) {
        this.authController = authController;
        this.authMiddleware = authMiddleware;
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        console.log("AuthRoutes: Routen werden initialisiert");
        // POST /login
        this.router.post("/", (0, AsyncHandler_1.asyncHandler)(this.authController.login.bind(this.authController)));
        // GET /login/me
        this.router.get("/me", (req, res, next) => this.authMiddleware.authenticate(req, res, next), (0, AsyncHandler_1.asyncHandler)(this.authController.getCurrentUser.bind(this.authController)));
    }
}
exports.AuthRoutes = AuthRoutes;
