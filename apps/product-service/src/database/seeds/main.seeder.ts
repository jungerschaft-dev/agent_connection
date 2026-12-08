import { DataSource } from 'typeorm';
import { Seeder } from 'typeorm-extension';

import ProductsSeeder from './products.seeder';

export class MainSeeder implements Seeder {
    async run(dataSource: DataSource): Promise<void> {
        await new ProductsSeeder().run(dataSource);
    }
}