import { Database } from "../database/Database";
import type { User } from "../models/User";
import type { IUserRepository } from "./IUserRepository";
import { ConflictError } from "../errors/ConflictError";

/**
 * Erweitert das Benutzermodell um das Passwort.
 *
 * Wird ausschließlich für die Authentifizierung benötigt.
 */
type UserWithPassword = User & {
  password: string;
};
/**
 * PostgreSQL-Implementierung des Benutzer-Repositories.
 *
 * Stellt sämtliche Datenbankoperationen für Benutzer bereit.
 * Die Klasse implementiert das Interface IUserRepository
 * und kapselt den Zugriff auf die PostgreSQL-Datenbank.
 *
 * @see IUserRepository
 */
export class PostgresUserRepository implements IUserRepository {
  /**
   * Erstellt eine neue Repository-Instanz.
   *
   * @param database Datenbankverbindung.
   */
  constructor(private readonly database: Database) {}
  /**
   * Liefert alle Benutzer in alphabetischer Reihenfolge.
   *
   * Die Sortierung erfolgt nach Nachname und Vorname.
   *
   * @returns Eine Liste aller Benutzer.
   */
  public async findAll(): Promise<User[]> {
    const result = await this.database.pool.query(
      `
     SELECT
      id,
      first_name as "firstName",
      last_name as "lastName",
      email,
      created_at,
      status,
      active_at
    FROM users ORDER BY last_name, first_name
      `
    );

    return result.rows;
  }
  /**
   * Sucht einen Benutzer anhand seiner ID.
   *
   * @param id Eindeutige Benutzer-ID.
   * @returns Den gefundenen Benutzer oder null.
   */
  public async findById(id: number): Promise<User | null> {
    const result = await this.database.pool.query(
      `
      SELECT id, 
        first_name as "firstName",
        last_name as "lastName",
        email,
        created_at, status, active_at
      FROM users
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0] ?? null;
  }
  /**
   * Sucht einen Benutzer anhand seiner E-Mail-Adresse.
   *
   * Diese Methode liefert zusätzlich den Passwort-Hash.
   * Der Passwort-Hash wird für die Authentifizierung benötigt.
   *
   * @param email E-Mail-Adresse des Benutzers.
   * @returns Benutzer einschließlich Passwort-Hash oder null.
   */
  public async findByEmail(email: string): Promise<UserWithPassword | null> {
    const result = await this.database.pool.query(
      `
      SELECT id, 
        first_name as "firstName",
        last_name as "lastName", 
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
  /**
   * Legt einen neuen Benutzer in der Datenbank an.
   *
   * Das Passwort wird als Hash gespeichert.
   *
   * @param firstName Vorname des Benutzers.
   * @param lastName Nachname des Benutzers.
   * @param email E-Mail-Adresse des Benutzers.
   * @param passwordHash Gehashter Passwortwert.
   * @returns Den neu angelegten Benutzer.
   * @throws ConflictError Wenn die E-Mail-Adresse bereits existiert.
   */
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
        RETURNING id,first_name as "firstName", last_name as "lastName", email,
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
  /**
   * Aktualisiert die persönlichen Daten eines Benutzers.
   *
   * @param id Benutzer-ID.
   * @param firstName Neuer Vorname.
   * @param lastName Neuer Nachname.
   * @param email Neue E-Mail-Adresse.
   * @returns Den aktualisierten Benutzer oder null.
   * @throws ConflictError Wenn die E-Mail-Adresse bereits vergeben ist.
   */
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
        RETURNING id, first_name as "firstName", last_name as "lastName", email,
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
  /**
   * Ändert den Aktivitätsstatus eines Benutzers.
   *
   * Bei Aktivierung wird zusätzlich der Zeitpunkt der Aktivierung
   * in active_at gespeichert.
   *
   * @param id Benutzer-ID.
   * @param status Neuer Benutzerstatus.
   * @returns Den aktualisierten Benutzer oder null.
   */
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
  /**
   * Ändert das Passwort eines Benutzers.
   *
   * Das übergebene Passwort muss bereits gehasht sein.
   *
   * @param id Benutzer-ID.
   * @param passwordHash Neuer Passwort-Hash.
   * @returns true bei erfolgreicher Änderung, sonst false.
   */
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
  /**
   * Deaktiviert einen Benutzer.
   *
   * Es erfolgt keine physische Löschung des Datensatzes.
   * Stattdessen wird der Benutzerstatus auf "inaktiv" gesetzt.
   *
   * @param id Benutzer-ID.
   * @returns true bei erfolgreicher Deaktivierung, sonst false.
   */
  public async delete(id: number): Promise<boolean> {
    // Benutzer werden nicht physisch gelöscht.
    // Stattdessen wird das Konto deaktiviert.
    return this.updateStatus(id, "inaktiv").then((user) => user !== null);
  }
}
