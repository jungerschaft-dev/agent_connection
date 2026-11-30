import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

import { Product } from '../products/product.entity';
import { Order } from '../orders/order.entity';
import { MainSeeder } from './seeds/main.seeder';

const options: DataSourceOptions & SeederOptions = {
    type: 'better-sqlite3',
    database: 'database.sqlite',
    entities: [Product, Order],
    synchronize: false,
    seeds: [MainSeeder],
};

export default new DataSource(options);