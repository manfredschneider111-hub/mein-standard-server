import type { User } from "../models/User";

export interface IUserRepository {
  findAll(): Promise<User[]>;

  findById(id: number): Promise<User | null>;

  findByEmail(email: string): Promise<(User & { password: string }) | null>;

  create(
    firstName: string,
    lastName: string,
    email: string,
    passwordHash: string
  ): Promise<User>;

  update(
    id: number,
    firstName: string,
    lastName: string,
    email: string
  ): Promise<User | null>;

  updatePassword(id: number, passwordHash: string): Promise<boolean>;

  updateStatus(id: number, status: "aktiv" | "inaktiv"): Promise<User | null>;

  delete(id: number): Promise<boolean>;
}
