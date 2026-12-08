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
                package: 'orders',
                protoPath: resolve('./libs/contracts/orders/proto/orders.proto'),
                url: '0.0.0.0:50052',
            },
        },
    );
    await app.listen();
}
bootstrap().then(() => console.log('GRPC orders api is running'));