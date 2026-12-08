"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
let ProductsService = class ProductsService {
    client;
    productsService;
    constructor(client) {
        this.client = client;
    }
    onModuleInit() {
        this.productsService = this.client.getService('ProductsService');
    }
    async getProductStock(productId) {
        const currentStock = await (0, rxjs_1.firstValueFrom)(this.productsService.getProductStock({ productId }));
        if (!currentStock || currentStock.statusCode === 404) {
            throw new common_1.NotFoundException({
                code: 'PRODUCT_NOT_FOUND',
                message: `Product with id ${productId} not found`,
            });
        }
        return currentStock;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('PRODUCTS_PACKAGE')),
    __metadata("design:paramtypes", [Object])
], ProductsService);
//# sourceMappingURL=products.service.js.map