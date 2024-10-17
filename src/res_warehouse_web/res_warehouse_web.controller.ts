import { Controller, Get, Param } from '@nestjs/common';
import { StoresService } from './res_warehouse_web.service';

@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) { }

    @Get()
    async findAll(): Promise<any> {
        return await this.storesService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: number): Promise<any> {
        return await this.storesService.findOne(id);
    }
}
