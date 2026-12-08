import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import OrdersSeeder from './orders.seeder';

export class MainSeeder implements Seeder {
    async run(dataSource: DataSource): Promise<void> {
        await new OrdersSeeder().run(dataSource);
    }
}