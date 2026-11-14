"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const UnauthorizedError_1 = require("../errors/UnauthorizedError");
const Config_1 = require("../config/Config");
class AuthService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async login(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new UnauthorizedError_1.UnauthorizedError("E-Mail-Adresse oder Passwort ist falsch", "INVALID_CREDENTIALS");
        }
        const passwordMatches = await bcrypt_1.default.compare(password, user.password);
        if (!passwordMatches) {
            throw new UnauthorizedError_1.UnauthorizedError("E-Mail-Adresse oder Passwort ist falsch", "INVALID_CREDENTIALS");
        }
        if (user.status !== "aktiv") {
            throw new UnauthorizedError_1.UnauthorizedError("Dein Benutzerkonto ist inaktiv", "USER_INACTIVE");
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, Config_1.config.jwt_secret, { expiresIn: "1h" });
        return {
            id: user.id,
            firstName: user.first_name,
            lastName: user.last_name,
            email: user.email,
            token,
        };
    }
    async getCurrentUser(id) {
        const user = await this.userRepository.findById(id);
        if (!user || user.status !== "aktiv") {
            throw new UnauthorizedError_1.UnauthorizedError("Benutzer ist nicht angemeldet oder inaktiv", "USER_INACTIVE");
        }
        return {
            id: user.id,
            firstName: user.first_name,
            lastName: user.last_name,
            email: user.email,
        };
    }
}
exports.AuthService = AuthService;
