import { User } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";

export class UserService {

    constructor(
        private readonly userRepository: UserRepository
    ) {}

    public getUsers(): User[] {

        return this.userRepository.findAll();
    }

    public getUserById(
        id: number
    ): User | undefined {

        return this.userRepository.findById(id);
    }

    public createUser(
        name: string,
        email: string
    ): User {

        const newUser: User = {
            id: this.userRepository.getNextId(),
            name,
            email
        };

        return this.userRepository.create(
            newUser
        );
    }

    public updateUser(
        id: number,
        name: string,
        email: string
    ): User | undefined {

        return this.userRepository.update(
            id,
            name,
            email
        );
    }

    public deleteUser(
        id: number
    ): boolean {

        return this.userRepository.delete(id);
    }
}