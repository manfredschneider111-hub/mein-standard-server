"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorMiddleware = void 0;
const AppError_1 = require("../errors/AppError");
class ErrorMiddleware {
    static handle(error, req, res, next) {
        console.error("Serverfehler:", error);
        if (error instanceof AppError_1.AppError) {
            res.status(error.statusCode).json({
                status: error.statusCode,
                code: error.code,
                message: error.message,
            });
            return;
        }
        res.status(500).json({
            status: 500,
            code: "INTERNAL_SERVER_ERROR",
            message: "Interner Serverfehler",
        });
    }
}
exports.ErrorMiddleware = ErrorMiddleware;
