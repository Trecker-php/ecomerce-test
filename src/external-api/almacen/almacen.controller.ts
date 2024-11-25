import { Body, Controller, Get, Headers, HttpException, HttpStatus, Post } from '@nestjs/common';
import { AlmacenService } from './almacen.service';

interface Line {
    id: number;
    product_odoo_id: number;
    quantity: number;
}

interface LocationData {
    warehouse_id: number;
    lines: Line[];
}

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

    @Post('existencesByWarehouse')
    async getExistencesByLocation(@Headers('Authorization') authHeader: string, @Body() locationData: LocationData): Promise<any> {
        const token = authHeader ? authHeader.split(' ')[1] : null;

        if (!token) {
            throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        }

        return this.externalApi.getExisteByLocation(token, locationData);
    }


}
