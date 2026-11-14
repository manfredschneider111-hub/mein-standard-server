import type { User } from "../models/User";

/**
 * Definiert den Vertrag für den Zugriff auf Benutzerdaten.
 *
 * Das Repository kapselt sämtliche Datenbankoperationen
 * für Benutzer. Die konkrete Implementierung erfolgt
 * beispielsweise durch PostgresUserRepository.
 */
export interface IUserRepository {
  /**
   * Liefert alle Benutzer.
   *
   * @returns Eine Liste aller Benutzer.
   */
  findAll(): Promise<User[]>;

  /**
   * Sucht einen Benutzer anhand seiner ID.
   *
   * @param id Eindeutige Benutzer-ID.
   * @returns Den gefundenen Benutzer oder null.
   */
  findById(id: number): Promise<User | null>;

  /**
   * Sucht einen Benutzer anhand seiner E-Mail-Adresse.
   *
   * @param email E-Mail-Adresse des Benutzers.
   * @returns Benutzer einschließlich Passwort-Hash oder null.
   */
  findByEmail(email: string): Promise<(User & { password: string }) | null>;

  /**
   * Legt einen neuen Benutzer an.
   *
   * @param firstName Vorname des Benutzers.
   * @param lastName Nachname des Benutzers.
   * @param email E-Mail-Adresse des Benutzers.
   * @param passwordHash Gehashter Passwortwert.
   * @returns Den neu angelegten Benutzer.
   */
  create(
    firstName: string,
    lastName: string,
    email: string,
    passwordHash: string
  ): Promise<User>;

  /**
   * Aktualisiert die persönlichen Daten eines Benutzers.
   *
   * @param id Benutzer-ID.
   * @param firstName Neuer Vorname.
   * @param lastName Neuer Nachname.
   * @param email Neue E-Mail-Adresse.
   * @returns Den aktualisierten Benutzer oder null.
   */
  update(
    id: number,
    firstName: string,
    lastName: string,
    email: string
  ): Promise<User | null>;

  /**
   * Ändert das Passwort eines Benutzers.
   *
   * @param id Benutzer-ID.
   * @param passwordHash Neuer Passwort-Hash.
   * @returns true bei erfolgreicher Änderung, sonst false.
   */
  updatePassword(id: number, passwordHash: string): Promise<boolean>;

  /**
   * Ändert den Aktivitätsstatus eines Benutzers.
   *
   * @param id Benutzer-ID.
   * @param status Neuer Benutzerstatus.
   * @returns Den aktualisierten Benutzer oder null.
   */
  updateStatus(id: number, status: "aktiv" | "inaktiv"): Promise<User | null>;

  /**
   * Löscht einen Benutzer.
   *
   * @param id Benutzer-ID.
   * @returns true bei erfolgreicher Löschung, sonst false.
   */
  delete(id: number): Promise<boolean>;
}
