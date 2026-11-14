"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidator = void 0;
const BadRequestError_1 = require("../errors/BadRequestError");
class UserValidator {
    validate(firstName, lastName, email, password) {
        const validated = this.validateNameAndEmail(firstName, lastName, email);
        const cleanPassword = this.validatePassword(password);
        return {
            ...validated,
            password: cleanPassword,
        };
    }
    validateUpdate(firstName, lastName, email) {
        return this.validateNameAndEmail(firstName, lastName, email);
    }
    validateNameAndEmail(firstName, lastName, email) {
        if (typeof firstName !== "string") {
            throw new BadRequestError_1.BadRequestError("Vorname muss ein Text sein", "INVALID_FIRST_NAME");
        }
        if (typeof lastName !== "string") {
            throw new BadRequestError_1.BadRequestError("Nachname muss ein Text sein", "INVALID_LAST_NAME");
        }
        if (typeof email !== "string") {
            throw new BadRequestError_1.BadRequestError("E-Mail-Adresse muss ein Text sein", "INVALID_EMAIL");
        }
        const cleanFirstName = firstName.trim();
        const cleanLastName = lastName.trim();
        const cleanEmail = email.trim().toLowerCase();
        if (cleanFirstName.length === 0) {
            throw new BadRequestError_1.BadRequestError("Vorname ist erforderlich", "INVALID_FIRST_NAME");
        }
        if (cleanFirstName.length > 100) {
            throw new BadRequestError_1.BadRequestError("Vorname darf maximal 100 Zeichen lang sein", "INVALID_FIRST_NAME");
        }
        if (cleanLastName.length === 0) {
            throw new BadRequestError_1.BadRequestError("Nachname ist erforderlich", "INVALID_LAST_NAME");
        }
        if (cleanLastName.length > 100) {
            throw new BadRequestError_1.BadRequestError("Nachname darf maximal 100 Zeichen lang sein", "INVALID_LAST_NAME");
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
        return {
            firstName: cleanFirstName,
            lastName: cleanLastName,
            email: cleanEmail,
        };
    }
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    validatePassword(password) {
        if (typeof password !== "string") {
            throw new BadRequestError_1.BadRequestError("Passwort muss ein Text sein", "INVALID_PASSWORD");
        }
        if (password.length < 8) {
            throw new BadRequestError_1.BadRequestError("Passwort muss mindestens 8 Zeichen lang sein", "INVALID_PASSWORD");
        }
        if (password.length > 100) {
            throw new BadRequestError_1.BadRequestError("Passwort darf maximal 100 Zeichen lang sein", "INVALID_PASSWORD");
        }
        return password;
    }
}
exports.UserValidator = UserValidator;
