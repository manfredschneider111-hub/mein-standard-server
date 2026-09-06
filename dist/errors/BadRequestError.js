"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadRequestError = void 0;
const AppError_1 = require("./AppError");
class BadRequestError extends AppError_1.AppError {
    constructor(message, code) {
        super(message, 400, code);
        this.name = "BadRequestError";
    }
}
exports.BadRequestError = BadRequestError;
