import { Controller, Get, Headers, HttpException, HttpStatus } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('products-odoo')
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
}
