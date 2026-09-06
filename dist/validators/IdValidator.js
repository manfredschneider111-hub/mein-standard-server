"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IdValidator = void 0;
const BadRequestError_1 = require("../errors/BadRequestError");
class IdValidator {
    validate(id) {
        if (Array.isArray(id)) {
            throw new BadRequestError_1.BadRequestError("Benutzer-ID ist ungültig", "INVALID_USER_ID");
        }
        const numericId = Number(id);
        if (!Number.isInteger(numericId) || numericId <= 0) {
            throw new BadRequestError_1.BadRequestError("Benutzer-ID muss eine positive ganze Zahl sein", "INVALID_USER_ID");
        }
        return numericId;
    }
}
exports.IdValidator = IdValidator;
