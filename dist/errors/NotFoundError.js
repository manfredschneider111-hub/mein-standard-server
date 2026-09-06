"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = void 0;
const AppError_1 = require("./AppError");
class NotFoundError extends AppError_1.AppError {
    constructor(message, code) {
        super(message, 404, code);
        this.name = "NotFoundError";
    }
}
exports.NotFoundError = NotFoundError;
