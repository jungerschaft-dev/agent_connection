import {Controller, Get, Query, ParseIntPipe} from '@nestjs/common';
import {OrdersService} from './orders.service';
import {
    ApiBadRequestResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiQuery,
    ApiUnauthorizedResponse
} from "@nestjs/swagger";
import {getOrderStatusDto} from "@contracts/orders/dto/order.dto";

@Controller('orders')
export class OrdersController {
    constructor(
        private readonly ordersService: OrdersService
    ) {}

    @Get('getOrderStatusById')
    @ApiOperation({ summary: 'Get order status', description: 'Requires an API key in the `x-api-key` request header.' })
    @ApiQuery({
        name: 'id',
        required: true,
        description: 'Order identity',
        schema: { type: 'integer', example: 1 },
    })
    @ApiOkResponse({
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
    })
    @ApiUnauthorizedResponse({ description: 'Incorrect ApiKey' })
    @ApiBadRequestResponse({
        description: 'Parameter is not numeric value',
    })
    @ApiNotFoundResponse({
        description: 'Not Found order with current id',
        schema: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
                code: { type: 'string', example: 'ORDER_NOT_FOUND' },
                message: { type: 'string', example: 'Order with id 123 not found' },
            },
        },
    })
    async getOrderStatusById(@Query('id', ParseIntPipe) id: number): Promise<getOrderStatusDto> {
        return await this.ordersService.getOrderStatusById(id);
    }
}
