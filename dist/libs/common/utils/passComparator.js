"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.comparePasswords = void 0;
const crypto_1 = __importDefault(require("crypto"));
const equatingTwoBufferBytes = (buff1, buff2, requiredLength) => {
    let buffer1 = buff1;
    let buffer2 = buff2;
    if (buffer1.length < requiredLength) {
        const paddingLength = Buffer.alloc(requiredLength - buffer1.length);
        buffer1 = Buffer.concat([buffer1, paddingLength]);
    }
    else {
        const paddingLength = Buffer.alloc(buffer1.length - requiredLength);
        buffer2 = Buffer.concat([buffer2, paddingLength]);
    }
    return {
        buff1: buffer1,
        buff2: buffer2,
    };
};
const comparePasswords = (password1, password2) => {
    if (!password1 || !password2) {
        return false;
    }
    const passBuffer1 = Buffer.from(password1);
    const passBuffer2 = Buffer.from(password2);
    const requiredLength = password2.length;
    const { buff1, buff2 } = equatingTwoBufferBytes(passBuffer1, passBuffer2, requiredLength);
    return crypto_1.default.timingSafeEqual(buff1, buff2);
};
exports.comparePasswords = comparePasswords;
//# sourceMappingURL=passComparator.js.map