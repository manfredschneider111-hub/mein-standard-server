import { TestDatabase } from "./TestDatabase";

async function testConnection(): Promise<void> {
  const database = new TestDatabase();

  try {
    const result = await database.pool.query(
      "SELECT current_database() AS database"
    );

    console.log("Verbindung erfolgreich!");
    console.log("Datenbank:", result.rows[0].database);
  } finally {
    await database.close();
  }
}

testConnection().catch(console.error);
