import "dotenv/config";
import { Pool } from "pg";

/**
 * Stellt die Verbindung zur Testdatenbank her.
 *
 * Verwendet ausschließlich die TEST_DB-Umgebungsvariablen.
 */
export class TestDatabase {
  public readonly pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: this.getString("TEST_DB_HOST"),
      port: this.getNumber("TEST_DB_PORT"),
      database: this.getString("TEST_DB_NAME"),
      user: this.getString("TEST_DB_USER"),
      password: this.getString("TEST_DB_PASSWORD"),
    });
  }

  private getString(name: string): string {
    const value = process.env[name];

    if (!value) {
      throw new Error(`Umgebungsvariable ${name} fehlt`);
    }

    return value;
  }

  private getNumber(name: string): number {
    const value = this.getString(name);
    const numberValue = Number(value);

    if (!Number.isInteger(numberValue)) {
      throw new Error(`Umgebungsvariable ${name} muss eine Zahl sein`);
    }

    return numberValue;
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}
