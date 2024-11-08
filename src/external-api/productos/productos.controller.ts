import { Body, Controller, Get, Headers, HttpException, HttpStatus, Param, Put } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('products')
export class ProductosController {
    constructor(private readonly externalApiService: ProductosService) {}

    @Get()
    async getProducts(@Headers('Authorization') authHeader: string): Promise<any> {
        // Extraer el token Bearer del encabezado
        const token = authHeader ? authHeader.split(' ')[1] : null;
        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }
        
        return this.externalApiService.getProducts(token);
    }

    @Get('all')
    async getAllProducts(@Headers('Authorization') authHeader: string): Promise<any> {
        const token = authHeader ? authHeader.split(' ')[1] : null;
        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }

        return this.externalApiService.getAllProductsOdoo(token);
    }

    @Get('all-db')
    async getAllProductsDB(): Promise<any> {
        return this.externalApiService.getAllProductsDB();
    }

    @Get(':product_id')
    async getProductById(@Param('product_id') product_id: number): Promise<any> {
        return this.externalApiService.getProductById(product_id);
    }

    @Put(':product_id')
    async updateProduct(@Param('product_id') product_id: number, @Body() updateData: string): Promise<any> {
        return this.externalApiService.updateProduct(product_id, updateData);
    }
}
