import { Controller, Get, Headers, HttpException, HttpStatus } from '@nestjs/common';
import { AlmacenService } from './almacen.service';

@Controller('almacen')
export class AlmacenController {
    constructor(private readonly externalApi: AlmacenService) {}


    @Get()
    async getAlmacen(@Headers('Authorization') authHeader: string, @Headers('product_odoo_id') productOdooId: number): Promise<any> {
        const token = authHeader ? authHeader.split(' ')[1] : null;

        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }
        
        return this.externalApi.getAlmacen(token, productOdooId);
    }


}
