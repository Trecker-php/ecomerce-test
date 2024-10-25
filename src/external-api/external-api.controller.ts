import { Controller, Get, Post } from '@nestjs/common';
import { ExternalApiService } from './external-api.service';

@Controller('external-api')
export class ExternalApiController {
    constructor(private readonly externalApiService: ExternalApiService) {}

    @Get('products')
    async getProducts(): Promise<any> {
        return this.externalApiService.getProducts();
    }

    @Post('user')
    async postUser(data: any): Promise<any> {
        return this.externalApiService.postClient(data);
    }
}
