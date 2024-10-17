import { Body, Controller, Get, Post } from '@nestjs/common';
import { ReportsService } from './res_reports_web.service';

@Controller('reports')
export class ReportsController {
    constructor(private readonly reports: ReportsService) { }

    @Get()
    async findAll(): Promise<any> {
        return await this.reports.findAll();
    }

    @Post()
    async create(@Body() body: any): Promise<any> {
        return await this.reports.create(body.name_store, body.name_departament, body.email_departament, body.user_name, body.user_phone, body.user_email, body.report_title, body.report_message);
    }
}
