import { Controller, Get, Post } from '@nestjs/common';
import { VentasService } from './ventas.service';

@Controller('ventas-odoo')
export class VenatsController {
    constructor(private readonly externalApiService: VentasService) {}
}
