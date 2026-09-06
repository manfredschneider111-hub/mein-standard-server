"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
const express_1 = require("express");
const AsyncHandler_1 = require("../middleware/AsyncHandler");
class UserRoutes {
    constructor(userController) {
        this.userController = userController;
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        console.log("UserRoutes: Routen werden initialisiert");
        // GET /users
        this.router.get("/", (0, AsyncHandler_1.asyncHandler)(this.userController.getUsers.bind(this.userController)));
        // GET /users/:id
        this.router.get("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.getUserById.bind(this.userController)));
        // POST /users
        this.router.post("/", (0, AsyncHandler_1.asyncHandler)(this.userController.createUser.bind(this.userController)));
        // PUT /users/:id
        this.router.put("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.updateUser.bind(this.userController)));
        // DELETE /users/:id
        this.router.delete("/:id", (0, AsyncHandler_1.asyncHandler)(this.userController.deleteUser.bind(this.userController)));
    }
}
exports.UserRoutes = UserRoutes;
