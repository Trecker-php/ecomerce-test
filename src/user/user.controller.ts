import { Controller, Get, Post, Body, Res, Put } from '@nestjs/common';
import { User } from './user.entity';
import { UserService } from './user.service';
import { CreateUserDto } from '../dto/user.dto';
import { first } from 'rxjs';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Post()
    async create(@Body() createUserDto: CreateUserDto): Promise<User> {
        const { code } = createUserDto; // Extrae el código del DTO
        return this.userService.create(createUserDto, code);
    }

    @Put()
    async update(@Body('token') token: string, @Body('first_name') first_name: string, @Body('last_name') last_name: string, @Body('telephone') telephone: string): Promise<any> {
        return this.userService.update(token, first_name, last_name, telephone);
    }
}
