import { Controller, Get, Param } from '@nestjs/common';
import { DepartamentsService } from './res_departaments_web.service';

@Controller('departaments')
export class DepartamentsController {
    constructor (private readonly departamentsService: DepartamentsService) { }

    @Get()
    async findAll(): Promise<any> {
        return await this.departamentsService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id') id: number): Promise<any> {
        return await this.departamentsService.findOne(id);
    }
}
