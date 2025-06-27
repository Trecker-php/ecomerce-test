import { Controller, Get, Post, Headers, Body, HttpException, HttpStatus } from '@nestjs/common';
import { VentasService } from './ventas.service';

@Controller('ventas-odoo')
export class VenatsController {
    constructor(private readonly externalApiService: VentasService) { }

    @Post('postOdoo')
    async post(@Headers('Authorization') authHeader: string, @Body('data') data: string): Promise<any> {
        // bypass de prueba para pedidos sin token (invitado)
        // const token = authHeader ? authHeader.split(' ')[1] : null;

        // if (!token) {
        //     throw new HttpException('Token is missing', HttpStatus.UNAUTHORIZED);
        // }

        return this.externalApiService.postSalse(data);
    }
}