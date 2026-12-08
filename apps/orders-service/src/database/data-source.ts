import 'reflect-metadata';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

import { Order } from '../orders/order.entity';
import { MainSeeder } from './seeds/main.seeder';

const options: DataSourceOptions & SeederOptions = {
    type: 'better-sqlite3',
    database: 'database.sqlite',
    entities: [Order],
    synchronize: false,
    seeds: [MainSeeder],
};

export default new DataSource(options);