import { User } from "../models/User";

export interface IUserRepository {
  findAll(): Promise<User[]>;

  findById(id: number): Promise<User | null>;

  findByEmail(email: string): Promise<(User & { password: string }) | null>;

  create(name: string, email: string, passwordHash: string): Promise<User>;

  update(id: number, name: string, email: string): Promise<User | null>;

  updatePassword(id: number, passwordHash: string): Promise<boolean>;

  delete(id: number): Promise<boolean>;
}
