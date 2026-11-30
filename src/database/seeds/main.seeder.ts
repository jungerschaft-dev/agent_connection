import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import ProductsSeeder from './products.seeder';
import OrdersSeeder from './orders.seeder';

export class MainSeeder implements Seeder {
    async run(dataSource: DataSource): Promise<void> {
        await new ProductsSeeder().run(dataSource);
        await new OrdersSeeder().run(dataSource);
    }
}