"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Database = void 0;
const Config_1 = require("../config/Config");
const pg_1 = require("pg");
class Database {
    constructor() {
        this.pool = new pg_1.Pool({
            host: Config_1.config.databaseHost,
            port: Config_1.config.databasePort,
            database: Config_1.config.databaseName,
            user: Config_1.config.databaseUser,
            password: Config_1.config.databasePassword,
        });
    }
}
exports.Database = Database;
