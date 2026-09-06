import bcrypt from "bcrypt";

import { IUserRepository } from "../repositories/IUserRepository";
import { BadRequestError } from "../errors/BadRequestError";
import { UnauthorizedError } from "../errors/UnauthorizedError";

export class AuthService {
  constructor(private readonly userRepository: IUserRepository) {}

  public async login(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new UnauthorizedError(
        "E-Mail-Adresse oder Passwort ist falsch",
        "INVALID_CREDENTIALS"
      );
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      throw new UnauthorizedError(
        "E-Mail-Adresse oder Passwort ist falsch",
        "INVALID_CREDENTIALS"
      );
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }
}
