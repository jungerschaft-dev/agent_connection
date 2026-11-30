import {Injectable, NotFoundException} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {Product} from "./product.entity";
import {Repository} from "typeorm";
import {getProductStockDto} from "./dto/product.dto";

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
    ) {}
    async getProductStock(productId: number): Promise<getProductStockDto> {
        const currentStock: getProductStockDto = await this.productRepository.findOne({where: {id: productId}, select: {stock: true}});
        if (!currentStock) {
            throw new NotFoundException({
                code: 'PRODUCT_NOT_FOUND',
                message: `Product with id ${productId} not found`,
            });
        }
        return currentStock;
    }
}
