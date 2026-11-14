"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
require("dotenv/config");
class Config {
    constructor() {
        this.databaseHost = this.getString("DB_HOST");
        this.databasePort = this.getNumber("DB_PORT");
        this.databaseName = this.getString("DB_NAME");
        this.databaseUser = this.getString("DB_USER");
        this.databasePassword = this.getString("DB_PASSWORD");
        this.jwt_secret = this.getString("JWT_SECRET");
    }
    getString(name) {
        const value = process.env[name];
        if (!value) {
            throw new Error(`Umgebungsvariable ${name} fehlt`);
        }
        return value;
    }
    getNumber(name) {
        const value = this.getString(name);
        const numberValue = Number(value);
        if (!Number.isInteger(numberValue)) {
            throw new Error(`Umgebungsvariable ${name} muss eine Zahl sein`);
        }
        return numberValue;
    }
}
exports.config = new Config();
