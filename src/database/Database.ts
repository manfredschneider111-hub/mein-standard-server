import { config } from "../config/Config";
import { Pool } from "pg";

export class Database {
  public readonly pool: Pool;

  constructor() {
    this.pool = new Pool({
      host: config.databaseHost,
      port: config.databasePort,
      database: config.databaseName,
      user: config.databaseUser,
      password: config.databasePassword,
    });
  }
}
