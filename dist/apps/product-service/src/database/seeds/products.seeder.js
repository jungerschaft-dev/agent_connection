"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const product_entity_1 = require("../../products/product.entity");
class ProductsSeeder {
    async run(dataSource) {
        const repository = dataSource.getRepository(product_entity_1.Product);
        await repository.upsert([
            { id: 1, name: 'MacBook Pro 14', price: 1999, stock: 15 },
            { id: 2, name: 'iPhone 17 Pro', price: 1199, stock: 0 },
            { id: 3, name: 'AirPods Pro', price: 249, stock: 25 },
            { id: 4, name: 'iPad Air', price: 699, stock: 8 },
            { id: 5, name: 'Apple Watch', price: 399, stock: 12 },
            { id: 6, name: 'Samsung Galaxy S25', price: 899, stock: 32 },
            { id: 7, name: 'Sony WH-1000XM5', price: 349, stock: 1 },
            { id: 8, name: 'Logitech MX Master 3S', price: 99, stock: 48 },
            { id: 9, name: 'Dell UltraSharp 27', price: 449, stock: 0 },
            { id: 10, name: 'Keychron K8 Pro', price: 109, stock: 120 },
        ], ['id']);
    }
}
exports.default = ProductsSeeder;
//# sourceMappingURL=products.seeder.js.map