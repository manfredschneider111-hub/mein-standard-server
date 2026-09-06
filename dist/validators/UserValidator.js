"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidator = void 0;
const BadRequestError_1 = require("../errors/BadRequestError");
class UserValidator {
    validate(name, email, password) {
        if (typeof name !== "string") {
            throw new BadRequestError_1.BadRequestError("Name muss ein Text sein", "INVALID_NAME");
        }
        if (typeof email !== "string") {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse muss ein Text sein", "INVALID_EMAIL");
        }
        if (typeof password !== "string") {
            throw new BadRequestError_1.BadRequestError("Passwort muss ein Text sein", "INVALID_PASSWORD");
        }
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        if (cleanName.length === 0) {
            throw new BadRequestError_1.BadRequestError("Name ist erforderlich", "INVALID_NAME");
        }
        if (cleanName.length > 100) {
            throw new BadRequestError_1.BadRequestError("Name darf maximal 100 Zeichen lang sein", "INVALID_NAME");
        }
        if (cleanEmail.length === 0) {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse ist erforderlich", "INVALID_EMAIL");
        }
        if (cleanEmail.length > 255) {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse darf maximal 255 Zeichen lang sein", "INVALID_EMAIL");
        }
        if (!this.isValidEmail(cleanEmail)) {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse ist ungültig", "INVALID_EMAIL");
        }
        if (password.length === 0) {
            throw new BadRequestError_1.BadRequestError("Passwort ist erforderlich", "INVALID_PASSWORD");
        }
        if (password.length < 8) {
            throw new BadRequestError_1.BadRequestError("Passwort muss mindestens 8 Zeichen lang sein", "INVALID_PASSWORD");
        }
        if (password.length > 100) {
            throw new BadRequestError_1.BadRequestError("Passwort darf maximal 100 Zeichen lang sein", "INVALID_PASSWORD");
        }
        return {
            name: cleanName,
            email: cleanEmail,
            password,
        };
    }
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}
exports.UserValidator = UserValidator;
