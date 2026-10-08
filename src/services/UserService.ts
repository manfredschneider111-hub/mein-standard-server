import bcrypt from "bcrypt";
import { User } from "../models/User";
import { IUserRepository } from "../repositories/IUserRepository";
import { NotFoundError } from "../errors/NotFoundError";

export class UserService {
  constructor(private readonly userRepository: IUserRepository) {}

  public async getUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  public async getUserById(id: number): Promise<User> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
    }

    return user;
  }

  public async createUser(
    name: string,
    email: string,
    password: string
  ): Promise<User> {
    const passwordHash = await bcrypt.hash(password, 12);
    return this.userRepository.create(name, email, passwordHash);
  }

  public async updateUser(
    id: number,
    name: string,
    email: string
  ): Promise<User> {
    const user = await this.userRepository.update(id, name, email);

    if (!user) {
      throw new NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
    }

    return user;
  }
  public async changePassword(id: number, password: string): Promise<void> {
    const passwordHash = await bcrypt.hash(password, 12);

    const updated = await this.userRepository.updatePassword(id, passwordHash);

    if (!updated) {
      throw new NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
    }
  }
  public async deleteUser(id: number): Promise<void> {
    const deleted = await this.userRepository.delete(id);

    if (!deleted) {
      throw new NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
    }
  }
}
