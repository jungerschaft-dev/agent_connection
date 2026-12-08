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
exports.ProductsController = void 0;
const common_1 = require("@nestjs/common");
const products_service_1 = require("./products.service");
const swagger_1 = require("@nestjs/swagger");
let ProductsController = class ProductsController {
    productsService;
    constructor(productsService) {
        this.productsService = productsService;
    }
    async getProductStock(id) {
        return await this.productsService.getProductStock(id);
    }
};
exports.ProductsController = ProductsController;
__decorate([
    (0, common_1.Get)('getProductStockByProductId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get product stock by id', description: 'Requires an API key in the `x-api-key` request header.' }),
    (0, swagger_1.ApiQuery)({
        name: 'id',
        required: true,
        description: 'Product identity',
        schema: { type: 'integer', example: 123 },
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Current product stock',
        schema: {
            type: 'object',
            required: ['stock'],
            properties: {
                stock: {
                    type: 'integer',
                    description: 'Current product stock',
                    example: 12,
                },
            },
        },
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({ description: 'Incorrect ApiKey' }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Parameter is not numeric value',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Product with current id not found',
        schema: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
                code: { type: 'string', example: 'PRODUCT_NOT_FOUND' },
                message: { type: 'string', example: 'Product with id 123 not found' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "getProductStock", null);
exports.ProductsController = ProductsController = __decorate([
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [products_service_1.ProductsService])
], ProductsController);
//# sourceMappingURL=products.controller.js.map