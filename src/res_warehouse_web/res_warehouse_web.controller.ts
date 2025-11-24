import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { StoresService } from './res_warehouse_web.service';

@Controller('stores')
export class StoresController {
    constructor(private readonly storesService: StoresService) { }

    @Get()
    async findAll(): Promise<any> {
        return await this.storesService.findAll();
    }
  @Get('location')
    async location(): Promise<any> {
        return this.storesService.getLocations();
    }
    @Get(':id')
    async findOne(@Param('id') id: number): Promise<any> {
        return await this.storesService.findOne(id);
    }
  
}
