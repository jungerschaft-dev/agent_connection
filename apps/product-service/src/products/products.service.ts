import {Injectable} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Product} from "./product.entity";
import {Repository} from "typeorm";
import {getProductStockDto} from "@contracts/products";

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {}
    async getProductStock(productId: number): Promise<getProductStockDto> {
        const currentStock: getProductStockDto = await this.productRepository.findOne({
            where: {id: productId},
            select: {stock: true}
        });
        if (!currentStock) {
            return { stock: null, statusCode: 404 }
        }
        return currentStock;
    }
}
