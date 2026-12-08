import {Controller, Get, Query, ParseIntPipe} from '@nestjs/common';
import {OrdersService} from './orders.service';
import {getOrderStatusDto} from "@contracts/orders/dto/order.dto";
import {GrpcMethod} from "@nestjs/microservices";

@Controller('orders-service')
export class OrdersController {
    constructor(
        private readonly ordersService: OrdersService
    ) {}

    @GrpcMethod('OrdersService', 'GetOrderStatusById')
    async getOrderStatusById(data: { id: number }): Promise<getOrderStatusDto> {
        return await this.ordersService.getOrderStatusById(data.id);
    }
}
