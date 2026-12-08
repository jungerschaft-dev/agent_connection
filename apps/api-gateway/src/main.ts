import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {ApiKeyGuard} from "@common/guards";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.setGlobalPrefix('api')
    app.enableVersioning({
        type: VersioningType.URI,
        defaultVersion: '1'
    })
    app.useGlobalGuards(new ApiKeyGuard())

    const config = new DocumentBuilder()
        .setTitle('Agent Connection API')
        .setDescription('API для проверки статуса заказа и остатка товара')
        .setVersion('1.0')
        .addApiKey(
            { type: 'apiKey', in: 'header', name: 'x-api-key' },
            'apiKey',
        )
        .addSecurityRequirements('apiKey')
        .addApiKey(
            {
                type: 'apiKey',
                in: 'header',
                name: 'x-api-key',
            },
            'apiKey',
        )
        .addSecurityRequirements('apiKey')
        .build();

    SwaggerModule.setup('docs', app, () =>
        SwaggerModule.createDocument(app, config),
    );

    await app.listen(3000);
}

bootstrap();
