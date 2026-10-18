import { Database } from "../database/Database";
import type { User } from "../models/User";
import type { IUserRepository } from "./IUserRepository";
import { ConflictError } from "../errors/ConflictError";

type UserWithPassword = User & {
  password: string;
};

export class PostgresUserRepository implements IUserRepository {
  constructor(private readonly database: Database) {}

  public async findAll(): Promise<User[]> {
    const result = await this.database.pool.query(
      `
     SELECT
      id,
      first_name AS "firstName",
      last_name AS "lastName",
      email,
      created_at,
      status,
      active_at
    FROM users ORDER BY last_name, first_name
      `
    );

    return result.rows;
  }

  public async findById(id: number): Promise<User | null> {
    const result = await this.database.pool.query(
      `
      SELECT id, 
        first_name as fistName,
        last_name as lastNem,
        email,
        created_at, status, active_at
      FROM users
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0] ?? null;
  }

  public async findByEmail(email: string): Promise<UserWithPassword | null> {
    const result = await this.database.pool.query(
      `
      SELECT id, 
        first_name,
        last_name, 
        email, 
        password,
        created_at, status, active_at
      FROM users
      WHERE email = $1
      `,
      [email]
    );

    return result.rows[0] ?? null;
  }

  public async create(
    firstName: string,
    lastName: string,
    email: string,
    passwordHash: string
  ): Promise<User> {
    try {
      const result = await this.database.pool.query(
        `
        INSERT INTO users (first_name, last_name, email, password)
        VALUES ($1,  $2, $3, $4)
        RETURNING id,first_name, last_name, email,
                  created_at, status, active_at
        `,
        [firstName, lastName, email, passwordHash]
      );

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

  public async update(
    id: number,
    firstName: string,
    lastName: string,
    email: string
  ): Promise<User | null> {
    try {
      const result = await this.database.pool.query(
        `
        UPDATE users
        SET first_name = $1,
            last_name = $2,
            email = $3
        WHERE id = $4
        RETURNING id, first_name, last_name, email,
                  created_at, status, active_at
        `,
        [firstName, lastName, email, id]
      );

      return result.rows[0] ?? null;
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

  public async updateStatus(
    id: number,
    status: "aktiv" | "inaktiv"
  ): Promise<User | null> {
    const result = await this.database.pool.query(
      `
      UPDATE users
      SET status = $2::varchar(10),
          active_at = CASE
            WHEN $2::varchar(10) = 'aktiv'::varchar(10)
              THEN CURRENT_TIMESTAMP
            ELSE active_at
          END
      WHERE id = $1
      RETURNING id, first_name, last_name, email,
                created_at, status, active_at
      `,
      [id, status]
    );

    return result.rows[0] ?? null;
  }

  public async updatePassword(
    id: number,
    passwordHash: string
  ): Promise<boolean> {
    const result = await this.database.pool.query(
      `
      UPDATE users
      SET password = $1
      WHERE id = $2
      `,
      [passwordHash, id]
    );

    return result.rowCount === 1;
  }

  public async delete(id: number): Promise<boolean> {
    // Benutzer werden nicht physisch gelöscht.
    // Stattdessen wird das Konto deaktiviert.
    return this.updateStatus(id, "inaktiv").then((user) => user !== null);
  }
}
