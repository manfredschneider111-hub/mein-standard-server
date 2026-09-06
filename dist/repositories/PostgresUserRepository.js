"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostgresUserRepository = void 0;
const ConflictError_1 = require("../errors/ConflictError");
class PostgresUserRepository {
    constructor(database) {
        this.database = database;
    }
    async findAll() {
        console.log("PostgresUserRepository: findAll()");
        const result = await this.database.pool.query(`
                SELECT id, name, email
                FROM users
                ORDER BY id
                `);
        console.log("Benutzer gefunden:", result.rows);
        return result.rows;
    }
    async findById(id) {
        const result = await this.database.pool.query(`
                SELECT id, name, email
                FROM users
                WHERE id = $1
                `, [id]);
        return result.rows[0];
    }
    async findByEmail(email) {
        const result = await this.database.pool.query(`
    SELECT id, name, email, password
    FROM users
    WHERE email = $1
    `, [email]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows[0];
    }
    async create(name, email, passwordHash) {
        try {
            const result = await this.database.pool.query(`
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, name, email
      `, [name, email, passwordHash]);
            return result.rows[0];
        }
        catch (error) {
            if (error.code === "23505") {
                throw new ConflictError_1.ConflictError("E-Mail-Adresse existiert bereits", "EMAIL_ALREADY_EXISTS");
            }
            throw error;
        }
    }
    async update(id, name, email) {
        try {
            const result = await this.database.pool.query(`
        UPDATE users
        SET name = $1,
            email = $2
        WHERE id = $3
        RETURNING id, name, email
        `, [name, email, id]);
            if (result.rows.length === 0) {
                return null;
            }
            return result.rows[0];
        }
        catch (error) {
            if (error instanceof Error && "code" in error && error.code === "23505") {
                throw new ConflictError_1.ConflictError("E-Mail-Adresse existiert bereits", "EMAIL_ALREADY_EXISTS");
            }
            throw error;
        }
    }
    async delete(id) {
        const result = await this.database.pool.query(`
        DELETE FROM users
        WHERE id = $1
        `, [id]);
        return result.rowCount === 1;
    }
}
exports.PostgresUserRepository = PostgresUserRepository;
