import { Database } from "./database/Database";

async function testDatabase(): Promise<void> {

    const database = new Database();

    try {

        const result = await database.pool.query(
            "SELECT NOW()"
        );

        console.log(
            "Datenbankverbindung erfolgreich!"
        );

        console.log(result.rows);

    } catch (error) {

        console.error(
            "Fehler bei der Datenbankverbindung:"
        );

        console.error(error);

    } finally {

        await database.pool.end();
    }
}

testDatabase();