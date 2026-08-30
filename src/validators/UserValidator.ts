import { User } from "../models/User";

export class UserValidator {

    public validateCreate(
        name: unknown,
        email: unknown
    ): string[] {

        const errors: string[] = [];

        if (typeof name !== "string") {
            errors.push("Name muss ein Text sein");
        } else if (name.trim().length === 0) {
            errors.push("Name darf nicht leer sein");
        }

        if (typeof email !== "string") {
            errors.push("E-Mail muss ein Text sein");
        } else if (!this.isValidEmail(email)) {
            errors.push("E-Mail-Adresse ist ungültig");
        }

        return errors;
    }

    public validateUpdate(
        name: unknown,
        email: unknown
    ): string[] {

        return this.validateCreate(name, email);
    }

    private isValidEmail(email: string): boolean {

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailRegex.test(email);
    }
}