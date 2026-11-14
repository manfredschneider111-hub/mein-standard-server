"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
const AsyncHandler_1 = require("../middleware/AsyncHandler");
class UserRoutes {
    constructor(userController, authMiddleware) {
        this.userController = userController;
        this.authMiddleware = authMiddleware;
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        console.log("UserRoutes: Routen werden initialisiert");
        // Alle User-Routen benötigen einen gültigen JWT
        this.router.use((req, res, next) => this.authMiddleware.authenticate(req, res, next));
        // GET /users
        this.router.get("/", (0, AsyncHandler_1.asyncHandler)(this.userController.getUsers.bind(this.userController)));
        // GET /users/:id
        this.router.get("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.getUserById.bind(this.userController)));
        // POST /users
        this.router.post("/", (0, AsyncHandler_1.asyncHandler)(this.userController.createUser.bind(this.userController)));
        // PUT /users/:id
        this.router.put("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.updateUser.bind(this.userController)));
        // PATCH /users/:id/password
        this.router.patch("/:id/password", (0, AsyncHandler_1.asyncHandler)(this.userController.changePassword.bind(this.userController)));
        // PATCH /users/:id/status
        this.router.patch("/:id/status", (0, AsyncHandler_1.asyncHandler)(this.userController.updateUserStatus.bind(this.userController)));
        // DELETE /users/:id
        this.router.delete("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.deleteUser.bind(this.userController)));
    }
}
exports.UserRoutes = UserRoutes;
