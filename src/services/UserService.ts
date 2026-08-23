import { User } from "../models/User";
import { PostgresUserRepository } from "../repositories/PostgresUserRepository";

export class UserService {

    constructor(
        private readonly userRepository: PostgresUserRepository
    ) {}

    public async getUsers(): Promise<User[]> {
        return this.userRepository.findAll();
    }

    public async getUserById(
        id: number
    ): Promise<User | undefined> {
        return this.userRepository.findById(id);
    }

    public async createUser(
        name: string,
        email: string
    ): Promise<User> {
        return this.userRepository.create(name, email);
    }

    public async updateUser(
        id: number,
        name: string,
        email: string
    ): Promise<User | undefined> {
        return this.userRepository.update(id, name, email);
    }

    public async deleteUser(
        id: number
    ): Promise<boolean> {
        return this.userRepository.delete(id);
    }
}