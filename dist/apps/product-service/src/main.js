"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const microservices_1 = require("@nestjs/microservices");
const node_path_1 = require("node:path");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.GRPC,
        options: {
            package: 'products',
            protoPath: (0, node_path_1.resolve)('./libs/contracts/products/proto/products.proto'),
            url: '0.0.0.0:50051',
        },
    });
    await app.listen();
}
bootstrap().then(() => console.log('GRPC products api is running'));
//# sourceMappingURL=main.js.map