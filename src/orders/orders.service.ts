import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Order} from './order.entity';
import {Repository} from 'typeorm';
import {getOrderStatus} from "./dto/order.dto";


@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private readonly OrderRepository: Repository<Order>,
    ) {}

    async getOrderStatusById(id: number): Promise<getOrderStatus> {
        const currentOrder: getOrderStatus | null = await this.OrderRepository.findOne({where: {id}, select: {status: true}});
        if (!currentOrder) {
            throw new NotFoundException({
                code: 'ORDER_NOT_FOUND',
                message: `Order with id ${id} not found`,
            });
        }
        console.log(`order: ${currentOrder}`);
        return currentOrder;
    }
}
