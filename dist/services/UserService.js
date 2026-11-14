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
    async createUser(firstName, lastName, email, password) {
        const passwordHash = await bcrypt_1.default.hash(password, 12);
        return this.userRepository.create(firstName, lastName, email, passwordHash);
    }
    async updateUser(id, firstName, lastName, email) {
        const user = await this.userRepository.update(id, firstName, lastName, email);
        if (!user) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
        return user;
    }
    async updateUserStatus(id, status) {
        const user = await this.userRepository.updateStatus(id, status);
        if (!user) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
        return user;
    }
    async changePassword(id, password) {
        const passwordHash = await bcrypt_1.default.hash(password, 12);
        const updated = await this.userRepository.updatePassword(id, passwordHash);
        if (!updated) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
    }
    async deleteUser(id) {
        const updated = await this.userRepository.delete(id);
        if (!updated) {
            throw new NotFoundError_1.NotFoundError("Benutzer nicht gefunden", "USER_NOT_FOUND");
        }
    }
}
exports.UserService = UserService;
