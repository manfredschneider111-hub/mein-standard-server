import { Database } from "../database/Database";
import { User } from "../models/User";
import { IUserRepository } from "./IUserRepository";
import { ConflictError } from "../errors/ConflictError";

export class PostgresUserRepository implements IUserRepository {
  constructor(private readonly database: Database) {}

  public async findAll(): Promise<User[]> {
    console.log("PostgresUserRepository: findAll()");

    const result = await this.database.pool.query(
      `
                SELECT id, name, email
                FROM users
                ORDER BY id
                `
    );

    console.log("Benutzer gefunden:", result.rows);

    return result.rows;
  }

  public async findById(id: number): Promise<User | null> {
    const result = await this.database.pool.query(
      `
                SELECT id, name, email
                FROM users
                WHERE id = $1
                `,
      [id]
    );

    return result.rows[0];
  }

  public async create(name: string, email: string): Promise<User> {
    try {
      const result = await this.database.pool.query(
        `
        INSERT INTO users (name, email)
        VALUES ($1, $2)
        RETURNING id, name, email
        `,
        [name, email]
      );

      return result.rows[0];
    } catch (error: any) {
      if (error.code === "23505") {
        throw new ConflictError(
          "E-Mail-Adresse existiert bereits",
          "EMAIL_ALREADY_EXISTS"
        );
      }

      throw error;
    }
  }

  public async update(
    id: number,
    name: string,
    email: string
  ): Promise<User | null> {
    try {
      const result = await this.database.pool.query(
        `
        UPDATE users
        SET name = $1,
            email = $2
        WHERE id = $3
        RETURNING id, name, email
        `,
        [name, email, id]
      );

      if (result.rows.length === 0) {
        return null;
      }

      return result.rows[0];
    } catch (error: unknown) {
      if (error instanceof Error && "code" in error && error.code === "23505") {
        throw new ConflictError(
          "E-Mail-Adresse existiert bereits",
          "EMAIL_ALREADY_EXISTS"
        );
      }

      throw error;
    }
  }

  public async delete(id: number): Promise<boolean> {
    const result = await this.database.pool.query(
      `
        DELETE FROM users
        WHERE id = $1
        `,
      [id]
    );

    return result.rowCount === 1;
  }
}
