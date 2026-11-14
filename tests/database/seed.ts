import { TestDatabase } from "./TestDatabase";
import bcrypt from "bcrypt";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

interface TestUser {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt: string;
  activatedAt: string;
  state: string;
}

interface TestData {
  users: TestUser[];
}

/**
 * Wandelt ein deutsches Datum in einen SQL-Zeitstempel um.
 *
 * Eingabe:  15.03.2024, 09:30:00
 * Ausgabe:  2024-03-15 09:30:00
 */
function toSqlTimestamp(value: string): string {
  const match = value.match(
    /^(\d{2})\.(\d{2})\.(\d{4}), (\d{2}):(\d{2}):(\d{2})$/
  );

  if (!match) {
    throw new Error(`Ungültiges Datumsformat: ${value}`);
  }

  const [, day, month, year, hours, minutes, seconds] = match;

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

async function seedDatabase(): Promise<void> {
  const database = new TestDatabase();

  try {
    const result = await database.pool.query(
      "SELECT current_database() AS database"
    );

    if (result.rows[0].database !== "mein_standard_test") {
      throw new Error("Falsche Datenbank! Seed abgebrochen.");
    }

    // JSON-Datei aus dem Client-Projekt lesen
    const filePath = resolve(
      process.cwd(),
      "../meine-standard-web-app/tests/data/users.json"
    );

    const fileContent = await readFile(filePath, "utf-8");
    const testData: TestData = JSON.parse(fileContent);

    const client = await database.pool.connect();

    try {
      await client.query("BEGIN");

      for (const user of testData.users) {
        const passwordHash = await bcrypt.hash(user.password, 12);

        await client.query(
          `INSERT INTO users
            (first_name, last_name, email, password,
             created_at, active_at, status)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            user.firstName,
            user.lastName,
            user.email,
            passwordHash,
            toSqlTimestamp(user.createdAt),
            toSqlTimestamp(user.activatedAt),
            user.state.toLowerCase(),
          ]
        );
      }

      await client.query("COMMIT");

      console.log(`${testData.users.length} Testbenutzer angelegt.`);
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } finally {
    await database.close();
  }
}

seedDatabase().catch((error: unknown) => {
  console.error("Fehler beim Anlegen der Testdaten:", error);
  process.exitCode = 1;
});
