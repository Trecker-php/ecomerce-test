import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/dto/user.dto';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('verify-email')
    async verifyEmail(@Body('email') email: string): Promise<any> {
        return await this.authService.verifyEmail(email);
    }

    @Post('login')
    async login(@Body('email') email: string, @Body('password') password: string): Promise<any> {
        return await this.authService.login(email, password);
    }

    @Post('change-password')
    async changePassword(@Body('email') email: string, @Body('code') code: string, @Body('password') password: string): Promise<any> {
        return await this.authService.changePassword(email, code, password);
    }

    @Post('verify-token')
    async verifyToken(@Body('token') token: string): Promise<any> {
        return await this.authService.verifyToken(token);
    }

    @Post('logout')
    async logout(@Body('token') token: string): Promise<any> {
        return await this.authService.logout(token);
    }

    @Post('register')
    async register(@Body() createUserDto: CreateUserDto): Promise<any> {
        const { code } = createUserDto;
        return await this.authService.register(createUserDto, code);
    }
}
