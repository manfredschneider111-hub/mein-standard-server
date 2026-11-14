import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { IUserRepository } from "../repositories/IUserRepository";
import { UnauthorizedError } from "../errors/UnauthorizedError";
import { config } from "../config/Config";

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

    if (user.status !== "aktiv") {
      throw new UnauthorizedError(
        "Dein Benutzerkonto ist inaktiv",
        "USER_INACTIVE"
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
      config.jwt_secret,
      { expiresIn: "1h" }
    );
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      token,
    };
  }

  public async getCurrentUser(id: number) {
    const user = await this.userRepository.findById(id);

    if (!user || user.status !== "aktiv") {
      throw new UnauthorizedError(
        "Benutzer ist nicht angemeldet oder inaktiv",
        "USER_INACTIVE"
      );
    }

    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    };
  }
}
