import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import {ClientsModule, Transport} from "@nestjs/microservices";
import {resolve} from "node:path";

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PRODUCTS_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'products',
          protoPath: resolve('./libs/contracts/products/proto/products.proto'),
          url: 'localhost:50051',
        },
      },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
