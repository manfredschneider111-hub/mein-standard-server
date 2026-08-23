import { Pool } from "pg";

export class Database {

    public readonly pool: Pool;

    constructor() {

        this.pool = new Pool({
            host: "localhost",
            port: 5432,
            user: "postgres",
            password: "postgres",
            database: "meinserver"
        });
    }
}