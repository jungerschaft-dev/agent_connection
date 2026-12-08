import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsModule } from './products/products.module';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'better-sqlite3',
            database: 'database.sqlite',
            autoLoadEntities: true,
            synchronize: true,
            logging: false,
            migrations: [],
            subscribers: [],
        }),
        ProductsModule,
    ],
})
export class AppModule {}