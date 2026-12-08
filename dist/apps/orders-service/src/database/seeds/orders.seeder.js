"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const order_entity_1 = require("../../orders/order.entity");
class ProductsSeeder {
    async run(dataSource) {
        const repository = dataSource.getRepository(order_entity_1.Order);
        await repository.upsert([
            { id: 1, productId: 1, orderCount: 2, status: 0 },
            { id: 2, productId: 3, orderCount: 1, status: 1 },
            { id: 3, productId: 5, orderCount: 3, status: 2 },
            { id: 4, productId: 2, orderCount: 1, status: 3 },
            { id: 5, productId: 6, orderCount: 4, status: 0 },
            { id: 6, productId: 8, orderCount: 2, status: 2 },
            { id: 7, productId: 7, orderCount: 1, status: 1 },
            { id: 8, productId: 9, orderCount: 2, status: 3 },
            { id: 9, productId: 10, orderCount: 5, status: 2 },
            { id: 10, productId: 4, orderCount: 1, status: 1 },
        ], ['id']);
    }
}
exports.default = ProductsSeeder;
//# sourceMappingURL=orders.seeder.js.map