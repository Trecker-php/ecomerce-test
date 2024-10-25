import { Controller, Get, Post } from '@nestjs/common';
import { ClientesService } from './clientes.service';

@Controller('clientes-odoo')
export class ClientesController {
    constructor(private readonly clientesService: ClientesService) {}

    @Post()
    async postUser(data: any): Promise<any> {
        return this.clientesService.postClient(data);
    }
}
