import { BadRequestError } from "../errors/BadRequestError";

export class IdValidator {
  public validate(id: string | string[]): number {
    if (Array.isArray(id)) {
      throw new BadRequestError("Benutzer-ID ist ungültig", "INVALID_USER_ID");
    }

    const numericId = Number(id);

    if (!Number.isInteger(numericId) || numericId <= 0) {
      throw new BadRequestError(
        "Benutzer-ID muss eine positive ganze Zahl sein",
        "INVALID_USER_ID"
      );
    }

    return numericId;
  }
}
