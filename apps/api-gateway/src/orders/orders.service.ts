import {Inject, Injectable, NotFoundException, OnModuleInit} from '@nestjs/common';
import {getOrderStatusDto} from "@contracts/orders/dto/order.dto";
import {firstValueFrom, Observable} from "rxjs";
import {ClientGrpc} from "@nestjs/microservices";

interface OrdersGrpcService {
    getOrderStatusById(data: {id: number }): Observable<getOrderStatusDto>;
}

@Injectable()
export class OrdersService implements OnModuleInit {
    private ordersService!: OrdersGrpcService;
    constructor(
        @Inject('ORDERS_PACKAGE') private readonly client: ClientGrpc,
    ) {}

    onModuleInit() {
        this.ordersService = this.client.getService<OrdersGrpcService>('OrdersService');
    }

    async getOrderStatusById(id: number): Promise<getOrderStatusDto> {
        const currentOrder: getOrderStatusDto = await firstValueFrom(this.ordersService.getOrderStatusById({id}));
        if (!currentOrder || currentOrder.statusCode === 404) {
            throw new NotFoundException({
                code: 'ORDER_NOT_FOUND',
                message: `Order with id ${id} not found`,
            });
        }
        return currentOrder;
    }
}
