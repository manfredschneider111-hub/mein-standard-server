import { User } from "../models/User";

export interface IUserRepository {

    findAll(): Promise<User[]>;

    findById(
        id: number
    ): Promise<User | undefined>;

    create(
        name: string,
        email: string
    ): Promise<User>;

    update(
        id: number,
        name: string,
        email: string
    ): Promise<User | undefined>;

    delete(
        id: number
    ): Promise<boolean>;
}