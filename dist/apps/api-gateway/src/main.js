"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const guards_1 = require("../../../libs/common/guards");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.enableVersioning({
        type: common_1.VersioningType.URI,
        defaultVersion: '1'
    });
    app.useGlobalGuards(new guards_1.ApiKeyGuard());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Agent Connection API')
        .setDescription('API для проверки статуса заказа и остатка товара')
        .setVersion('1.0')
        .addApiKey({ type: 'apiKey', in: 'header', name: 'x-api-key' }, 'apiKey')
        .addSecurityRequirements('apiKey')
        .addApiKey({
        type: 'apiKey',
        in: 'header',
        name: 'x-api-key',
    }, 'apiKey')
        .addSecurityRequirements('apiKey')
        .build();
    swagger_1.SwaggerModule.setup('docs', app, () => swagger_1.SwaggerModule.createDocument(app, config));
    await app.listen(3000);
}
bootstrap();
//# sourceMappingURL=main.js.map