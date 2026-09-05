import { BadRequestError } from "../errors/BadRequestError";

export interface ValidatedUserData {
  name: string;
  email: string;
}

export class UserValidator {
  public validate(name: unknown, email: unknown): ValidatedUserData {
    if (typeof name !== "string") {
      throw new BadRequestError("Name muss ein Text sein", "INVALID_NAME");
    }

    if (typeof email !== "string") {
      throw new BadRequestError(
        "E-Mail-Adresse muss ein Text sein",
        "INVALID_EMAIL"
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length === 0) {
      throw new BadRequestError("Name ist erforderlich", "INVALID_NAME");
    }

    if (cleanName.length > 100) {
      throw new BadRequestError(
        "Name darf maximal 100 Zeichen lang sein",
        "INVALID_NAME"
      );
    }

    if (cleanEmail.length === 0) {
      throw new BadRequestError(
        "E-Mail-Adresse ist erforderlich",
        "INVALID_EMAIL"
      );
    }

    if (cleanEmail.length > 255) {
      throw new BadRequestError(
        "E-Mail-Adresse darf maximal 255 Zeichen lang sein",
        "INVALID_EMAIL"
      );
    }

    if (!this.isValidEmail(cleanEmail)) {
      throw new BadRequestError("E-Mail-Adresse ist ungültig", "INVALID_EMAIL");
    }

    return {
      name: cleanName,
      email: cleanEmail,
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailRegex.test(email);
  }
}
