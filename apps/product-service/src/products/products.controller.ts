import {Controller, Get, Param, ParseIntPipe, Query} from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import {ProductsService} from "./products.service";
import {getProductStockDto} from "@contracts/products";
import {
    ApiBadRequestResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiQuery,
    ApiUnauthorizedResponse
} from "@nestjs/swagger";


@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @GrpcMethod('ProductsService', 'GetProductStock')
    async getProductStock(data: { productId: number }): Promise<getProductStockDto> {
        return await this.productsService.getProductStock(data.productId);
    }
}
