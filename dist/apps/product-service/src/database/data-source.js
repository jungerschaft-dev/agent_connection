"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const product_entity_1 = require("../products/product.entity");
const main_seeder_1 = require("./seeds/main.seeder");
const options = {
    type: 'better-sqlite3',
    database: 'database.sqlite',
    entities: [product_entity_1.Product],
    synchronize: false,
    seeds: [main_seeder_1.MainSeeder],
};
exports.default = new typeorm_1.DataSource(options);
//# sourceMappingURL=data-source.js.map