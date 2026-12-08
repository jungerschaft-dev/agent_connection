"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiKeyGuard = void 0;
const common_1 = require("@nestjs/common");
const dotenv_1 = __importDefault(require("dotenv"));
const passComparator_1 = require("../utils/passComparator");
const node_path_1 = require("node:path");
dotenv_1.default.config({ path: (0, node_path_1.resolve)("./.env") });
class ApiKeyGuard {
    canActivate(context) {
        if (process.env.NODE_ENV === "debug") {
            return true;
        }
        const request = context.switchToHttp().getRequest();
        const apikey = request.headers['x-api-key'];
        const expectedKey = process.env.xapikey;
        if (!(0, passComparator_1.comparePasswords)(apikey, expectedKey)) {
            throw new common_1.UnauthorizedException({
                code: 'UNAUTHORIZED',
                message: 'Unauthorized',
            });
        }
        return true;
    }
}
exports.ApiKeyGuard = ApiKeyGuard;
//# sourceMappingURL=api-key.guard.js.map