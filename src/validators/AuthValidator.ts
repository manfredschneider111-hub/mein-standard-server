import { BadRequestError } from "../errors/BadRequestError";

export interface ValidatedLoginData {
  email: string;
  password: string;
}

export class AuthValidator {
  public validate(email: unknown, password: unknown): ValidatedLoginData {
    if (typeof email !== "string") {
      throw new BadRequestError(
        "E-Mail-Adresse muss ein Text sein",
        "INVALID_EMAIL"
      );
    }

    if (typeof password !== "string") {
      throw new BadRequestError(
        "Passwort muss ein Text sein",
        "INVALID_PASSWORD"
      );
    }

    const cleanEmail = email.trim().toLowerCase();

    if (cleanEmail.length === 0) {
      throw new BadRequestError(
        "E-Mail-Adresse ist erforderlich",
        "INVALID_EMAIL"
      );
    }

    if (password.length === 0) {
      throw new BadRequestError(
        "Passwort ist erforderlich",
        "INVALID_PASSWORD"
      );
    }

    return {
      email: cleanEmail,
      password,
    };
  }
}
