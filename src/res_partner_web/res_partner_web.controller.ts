import { Controller, Post, Body, Put,Get,Param, Query } from '@nestjs/common';
import { res_partner_web } from './res_partner_web.entity';
import { UserService } from './res_partner_web.service';
import { CreateUserDto } from '../dto/user.dto';
import { ConfigService } from '@nestjs/config';
@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService,private ConfigService: ConfigService) { }

    @Post()
    async create(@Body() createUserDto: CreateUserDto): Promise<res_partner_web> {
     const { code } = createUserDto; // Extrae el código del DTO
     return this.userService.create(createUserDto, code);
    }

    // @Put()
    // async update(@Body('token') token: string, @Body('first_name') first_name: string, @Body('last_name') last_name: string, @Body('telephone') telephone: string): Promise<any> {
    //     return this.userService.update(token, first_name, last_name, telephone);
    // }

    @Get("location")
    async nerbyStores(@Query("origin") origin: string, @Query("destinations") destination: string): Promise<any> {
        const apiKey = this.ConfigService.get<string>('MAPS_SERVER_KEY');
        const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin}&destinations=${destination}&key=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();
        return data;
    }
}
