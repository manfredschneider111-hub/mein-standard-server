import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { IUserRepository } from "../repositories/IUserRepository";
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
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "1h" }
    );
    console.log(token);
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      token,
    };
  }
}
