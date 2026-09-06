"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthValidator = void 0;
const BadRequestError_1 = require("../errors/BadRequestError");
class AuthValidator {
    validate(email, password) {
        if (typeof email !== "string") {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse muss ein Text sein", "INVALID_EMAIL");
        }
        if (typeof password !== "string") {
            throw new BadRequestError_1.BadRequestError("Passwort muss ein Text sein", "INVALID_PASSWORD");
        }
        const cleanEmail = email.trim().toLowerCase();
        if (cleanEmail.length === 0) {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse ist erforderlich", "INVALID_EMAIL");
        }
        if (password.length === 0) {
            throw new BadRequestError_1.BadRequestError("Passwort ist erforderlich", "INVALID_PASSWORD");
        }
        return {
            email: cleanEmail,
            password,
        };
    }
}
exports.AuthValidator = AuthValidator;
