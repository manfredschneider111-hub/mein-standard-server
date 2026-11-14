"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const Container_1 = require("./config/Container");
const ErrorMiddleware_1 = require("./middleware/ErrorMiddleware");
class App {
    constructor() {
        this.app = (0, express_1.default)();
        this.container = new Container_1.Container();
        this.initializeMiddleware();
        this.initializeRoutes();
        this.initializeErrorHandling();
    }
    initializeMiddleware() {
        this.app.use((0, cors_1.default)());
        this.app.use(express_1.default.json());
    }
    initializeRoutes() {
        this.app.use("/users", this.container.userRoutes.router);
        this.app.use("/login", this.container.authRoutes.router);
    }
    initializeErrorHandling() {
        this.app.use(ErrorMiddleware_1.ErrorMiddleware.handle);
    }
}
exports.App = App;
