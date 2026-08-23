import { Database } from "../database/Database";
import { User } from "../models/User";
import { IUserRepository } from "./IUserRepository";

export class PostgresUserRepository implements IUserRepository{

    constructor(
        private readonly database: Database
    ) {}

    public async findAll(): Promise<User[]> {

        console.log("PostgresUserRepository: findAll()");

        const result =
            await this.database.pool.query(
                `
                SELECT id, name, email
                FROM users
                ORDER BY id
                `
            );

        console.log(
            "Benutzer gefunden:",
            result.rows
        );

        return result.rows;
    }

    public async findById(
        id: number
    ): Promise<User | undefined> {

        const result =
            await this.database.pool.query(
                `
                SELECT id, name, email
                FROM users
                WHERE id = $1
                `,
                [id]
            );

        return result.rows[0];
    }

    public async create(
        name: string,
        email: string
    ): Promise<User> {

        const result =
            await this.database.pool.query(
                `
                INSERT INTO users (name, email)
                VALUES ($1, $2)
                RETURNING id, name, email
                `,
                [name, email]
            );

        return result.rows[0];
    }

    public async update(
        id: number,
        name: string,
        email: string
    ): Promise<User | undefined> {

        const result =
            await this.database.pool.query(
                `
                UPDATE users
                SET name = $1,
                    email = $2
                WHERE id = $3
                RETURNING id, name, email
                `,
                [name, email, id]
            );

        return result.rows[0];
    }

    public async delete(
        id: number
    ): Promise<boolean> {

        const result =
            await this.database.pool.query(
                `
                DELETE FROM users
                WHERE id = $1
                `,
                [id]
            );

        return result.rowCount === 1;
    }
}