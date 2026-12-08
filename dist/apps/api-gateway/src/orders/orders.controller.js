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
exports.OrdersController = void 0;
const common_1 = require("@nestjs/common");
const orders_service_1 = require("./orders.service");
const swagger_1 = require("@nestjs/swagger");
let OrdersController = class OrdersController {
    ordersService;
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    async getOrderStatusById(id) {
        return await this.ordersService.getOrderStatusById(id);
    }
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Get)('getOrderStatusById'),
    (0, swagger_1.ApiOperation)({ summary: 'Get order status', description: 'Requires an API key in the `x-api-key` request header.' }),
    (0, swagger_1.ApiQuery)({
        name: 'id',
        required: true,
        description: 'Order identity',
        schema: { type: 'integer', example: 1 },
    }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Get order status',
        schema: {
            type: 'object',
            required: ['id'],
            properties: {
                status: {
                    type: 'integer',
                    enum: [0, 1, 2, 3],
                    description: "0 - CREATED, 1 - ASSEMBLED_BY_THE_SELLER, 2 - DELIVERED_TO_PICKUP_POINT, 3 - RECEIVED_BY_CUSTOMER",
                    example: 2
                }
            }
        }
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({ description: 'Incorrect ApiKey' }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: 'Parameter is not numeric value',
    }),
    (0, swagger_1.ApiNotFoundResponse)({
        description: 'Not Found order with current id',
        schema: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
                code: { type: 'string', example: 'ORDER_NOT_FOUND' },
                message: { type: 'string', example: 'Order with id 123 not found' },
            },
        },
    }),
    __param(0, (0, common_1.Query)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getOrderStatusById", null);
exports.OrdersController = OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.OrdersService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map