"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MainSeeder = void 0;
const products_seeder_1 = __importDefault(require("./products.seeder"));
class MainSeeder {
    async run(dataSource) {
        await new products_seeder_1.default().run(dataSource);
    }
}
exports.MainSeeder = MainSeeder;
//# sourceMappingURL=main.seeder.js.map