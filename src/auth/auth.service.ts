import { Injectable, Post, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async login(email: string, password: string): Promise<any> {
        const user = await this.userRepository.findOne({ where: { email } });

        if (!user) {
            return {
                success: false,
                errors: [{
                    code: 'email',
                    message: 'User not found',
                }],
            };
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return {
                success: false,
                errors: [{
                    code: 'password',
                    message: 'Password is incorrect',
                }],
            };
        }

        return {
            success: true,
            data: {
                user,
            },
            message: 'User logged in',
        };
    }

    async verifyEmail(email: string): Promise<any> {
        const user = await this.userRepository.findOne({ where: { email } });

        if (user) {
            return {
                success: false,
                errors: [{
                    code: 'email',
                    message: 'Email is already taken ' + email,
                }],
            };
        }

        return {
            success: true,
            data: {
                email: email,
            },
            message: 'Email is available ' + email,
        };
    }
}
