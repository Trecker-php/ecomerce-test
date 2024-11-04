import { Controller, Get, Post } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('products-odoo')
export class ProductosController {
    constructor(private readonly externalApiService: ProductosService) {}

    @Get()
    async getProducts(): Promise<any> {
        return this.externalApiService.getProducts();
    }

    @Get('all')
    async getAllProducts(): Promise<any> {
        return this.externalApiService.getAllProducts();
    }

    @Get('all-db')
    async getAllProductsDB(): Promise<any> {
        return this.externalApiService.getAllProductsDB();
    }
}
