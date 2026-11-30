import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {ApiKeyGuard} from "./guards/api-key.guard";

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

// import { AppDataSource } from "./data-source"
// import { User } from "./entities/User"
// import { DbDataSource } from "./db/db.module";

// DbDataSource.then(async () => {
//
//     console.log("Inserting a new user into the database...")
//     const user = new User()
//     user.firstName = "Timberr3"
//     user.lastName = "Saw"
//     user.age = 25
//     await AppDataSource.manager.save(user)
//     console.log("Saved a new user with id: " + user.id)
//
//     console.log("Loading users from the database...")
//     const users = await AppDataSource.manager.find(User)
//     console.log("Loaded users: ", users)
//
//     console.log("Here you can setup and run express / fastify / any other framework.")
//
// }).catch(error => console.log(error))
