import {Inject, Injectable, NotFoundException, OnModuleInit} from '@nestjs/common';
import {getProductStockDto} from "@contracts/products";
import { ClientGrpc } from '@nestjs/microservices';
import { Observable, firstValueFrom } from 'rxjs';

interface ProductsGrpcService {
    getProductStock(data: {productId: number }): Observable<getProductStockDto>;
}

@Injectable()
export class ProductsService implements OnModuleInit {
    private productsService!: ProductsGrpcService;
    constructor(
        @Inject('PRODUCTS_PACKAGE') private readonly client: ClientGrpc,
    ) {}

    onModuleInit() {
        this.productsService = this.client.getService<ProductsGrpcService>('ProductsService');
    }
    async getProductStock(productId: number): Promise<getProductStockDto> {
        const currentStock: getProductStockDto = await firstValueFrom(this.productsService.getProductStock({productId}));
        if (!currentStock || currentStock.statusCode === 404) {
            throw new NotFoundException({
                code: 'PRODUCT_NOT_FOUND',
                message: `Product with id ${productId} not found`,
            });
        }
        return currentStock;
    }
}
