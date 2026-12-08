import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import {Order} from './order.entity';
import {Repository} from 'typeorm';
import {getOrderStatusDto} from "@contracts/orders/dto/order.dto";


@Injectable()
export class OrdersService {
    constructor(
        @InjectRepository(Order)
        private readonly OrderRepository: Repository<Order>,
    ) {}

    async getOrderStatusById(id: number): Promise<getOrderStatusDto> {
        const currentOrder: getOrderStatusDto | null = await this.OrderRepository.findOne({
            where: {id},
            select: {status: true}
        });
        if (!currentOrder) {
            return { status: null, statusCode: 404 }
        }
        console.log(`order: ${currentOrder}`);
        return currentOrder;
    }
}
