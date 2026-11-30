import {Controller, Get, Param, ParseIntPipe, Query} from '@nestjs/common';
import {ProductsService} from "./products.service";
import {getProductStockDto} from "./dto/product.dto";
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

    @Get('getProductStockByProductId')
    @ApiOperation({ summary: 'Get product stock by id', description: 'Requires an API key in the `x-api-key` request header.' })
    @ApiQuery({
        name: 'id',
        required: true,
        description: 'Product identity',
        schema: { type: 'integer', example: 123 },
    })
    @ApiOkResponse({
        description: 'Current product stock',
        schema: {
            type: 'object',
            required: ['stock'],
            properties: {
                stock: {
                    type: 'integer',
                    description: 'Current product stock',
                    example: 12,
                },
            },
        },
    })
    @ApiUnauthorizedResponse({ description: 'Incorrect ApiKey' })
    @ApiBadRequestResponse({
        description: 'Parameter is not numeric value',
    })
    @ApiNotFoundResponse({
        description: 'Product with current id not found',
        schema: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
                code: { type: 'string', example: 'PRODUCT_NOT_FOUND' },
                message: { type: 'string', example: 'Product with id 123 not found' },
            },
        },
    })
    async getProductStock(@Query('id', ParseIntPipe) id: number): Promise<getProductStockDto> {
        return await this.productsService.getProductStock(id);
    }
}
