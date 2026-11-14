/**
 * Repräsentiert einen Benutzer der Anwendung.
 *
 * Enthält die persönlichen Daten, den Registrierungszeitpunkt
 * sowie den aktuellen Aktivitätsstatus.
 */
export interface User {
  /** Eindeutige ID des Benutzers. */
  id: number;

  /** Vorname des Benutzers. */
  firstName: string;

  /** Nachname des Benutzers. */
  lastName: string;

  /** Eindeutige E-Mail-Adresse des Benutzers. */
  email: string;

  /** Zeitpunkt der Registrierung. */
  created_at: string;

  /** Aktueller Status des Benutzers. */
  status: "aktiv" | "inaktiv";

  /**
   * Zeitpunkt der letzten Aktivität.
   * Ist null, wenn keine Aktivität gespeichert wurde.
   */
  active_at: string | null;
}
