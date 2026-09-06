"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const NotFoundError_1 = require("../errors/NotFoundError");
class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async getUsers() {
        return this.userRepository.findAll();
    }
    async getUserById(id) {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
        return user;
    }
    async createUser(name, email, password) {
        const passwordHash = await bcrypt_1.default.hash(password, 12);
        return this.userRepository.create(name, email, passwordHash);
    }
    async updateUser(id, name, email) {
        const user = await this.userRepository.update(id, name, email);
        if (!user) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
        return user;
    }
    async deleteUser(id) {
        const deleted = await this.userRepository.delete(id);
        if (!deleted) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
    }
}
exports.UserService = UserService;
