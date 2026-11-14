import { TestDatabase } from "./TestDatabase";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

async function resetDatabase(): Promise<void> {
  const database = new TestDatabase();

  try {
    // Sicherheitsprüfung
    const result = await database.pool.query(
      "SELECT current_database() AS database"
    );

    const databaseName = result.rows[0].database;

    if (databaseName !== "mein_standard_test") {
      throw new Error(`Falsche Datenbank: ${databaseName}. Reset abgebrochen!`);
    }

    console.log(`Setze Datenbank ${databaseName} zurück ...`);

    // Transaktion starten
    const client = await database.pool.connect();

    try {
      await client.query("BEGIN");

      // Tabelle entfernen
      await client.query("DROP TABLE IF EXISTS public.users CASCADE");

      // Tabellenschema einlesen
      const schema = await readFile(
        resolve(process.cwd(), "tests/database/schema.sql"),
        "utf-8"
      );

      // Tabelle neu anlegen
      await client.query(schema);

      await client.query("COMMIT");

      console.log("Testdatenbank erfolgreich zurückgesetzt.");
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

resetDatabase().catch((error: unknown) => {
  console.error("Fehler beim Zurücksetzen:", error);
  process.exitCode = 1;
});
