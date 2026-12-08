import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { resolve } from 'node:path';
import { AppModule } from './app.module';

async function bootstrap() {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
        AppModule,
        {
            transport: Transport.GRPC,
            options: {
                package: 'products',
                protoPath: resolve('./libs/contracts/products/proto/products.proto'),
                url: '0.0.0.0:50051',
            },
        },
    );
    await app.listen();
}
bootstrap().then(() => console.log('GRPC products api is running'));