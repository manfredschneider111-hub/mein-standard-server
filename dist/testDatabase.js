"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Database_1 = require("./database/Database");
async function testDatabase() {
    const database = new Database_1.Database();
    try {
        const result = await database.pool.query("SELECT NOW()");
        console.log("Datenbankverbindung erfolgreich!");
        console.log(result.rows);
    }
    catch (error) {
        console.error("Fehler bei der Datenbankverbindung:");
        console.error(error);
    }
    finally {
        await database.pool.end();
    }
}
testDatabase();
