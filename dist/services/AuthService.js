"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const UnauthorizedError_1 = require("../errors/UnauthorizedError");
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
        return {
            id: user.id,
            name: user.name,
            email: user.email,
        };
    }
}
exports.AuthService = AuthService;
