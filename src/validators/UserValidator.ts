import { BadRequestError } from "../errors/BadRequestError";

export interface ValidatedUserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface ValidatedUserUpdateData {
  firstName: string;
  lastName: string;
  email: string;
}

export class UserValidator {
  public validate(
    firstName: unknown,
    lastName: unknown,
    email: unknown,
    password: unknown
  ): ValidatedUserData {
    const validated = this.validateNameAndEmail(firstName, lastName, email);

    const cleanPassword = this.validatePassword(password);

    return {
      ...validated,
      password: cleanPassword,
    };
  }

  public validateUpdate(
    firstName: unknown,
    lastName: unknown,
    email: unknown
  ): ValidatedUserUpdateData {
    return this.validateNameAndEmail(firstName, lastName, email);
  }

  private validateNameAndEmail(
    firstName: unknown,
    lastName: unknown,
    email: unknown
  ): ValidatedUserUpdateData {
    if (typeof firstName !== "string") {
      throw new BadRequestError(
        "Vorname muss ein Text sein",
        "INVALID_FIRST_NAME"
      );
    }

    if (typeof lastName !== "string") {
      throw new BadRequestError(
        "Nachname muss ein Text sein",
        "INVALID_LAST_NAME"
      );
    }

    if (typeof email !== "string") {
      throw new BadRequestError(
        "E-Mail-Adresse muss ein Text sein",
        "INVALID_EMAIL"
      );
    }

    const cleanFirstName = firstName.trim();
    const cleanLastName = lastName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanFirstName.length === 0) {
      throw new BadRequestError(
        "Vorname ist erforderlich",
        "INVALID_FIRST_NAME"
      );
    }

    if (cleanFirstName.length > 100) {
      throw new BadRequestError(
        "Vorname darf maximal 100 Zeichen lang sein",
        "INVALID_FIRST_NAME"
      );
    }

    if (cleanLastName.length === 0) {
      throw new BadRequestError(
        "Nachname ist erforderlich",
        "INVALID_LAST_NAME"
      );
    }

    if (cleanLastName.length > 100) {
      throw new BadRequestError(
        "Nachname darf maximal 100 Zeichen lang sein",
        "INVALID_LAST_NAME"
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
      firstName: cleanFirstName,
      lastName: cleanLastName,
      email: cleanEmail,
    };
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  public validatePassword(password: unknown): string {
    if (typeof password !== "string") {
      throw new BadRequestError(
        "Passwort muss ein Text sein",
        "INVALID_PASSWORD"
      );
    }

    if (password.length < 8) {
      throw new BadRequestError(
        "Passwort muss mindestens 8 Zeichen lang sein",
        "INVALID_PASSWORD"
      );
    }

    if (password.length > 100) {
      throw new BadRequestError(
        "Passwort darf maximal 100 Zeichen lang sein",
        "INVALID_PASSWORD"
      );
    }

    return password;
  }
}
