import { Injectable, Post, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { VerificationCode } from 'src/verification_code/verification_code.entity';
import { VerificationCodeService } from 'src/verification_code/verification_code.service';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private jwtService: JwtService,
        @InjectRepository(VerificationCode)
        private readonly verificationCodeRepository: Repository<VerificationCode>,
        private verificationCodeService: VerificationCodeService,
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

        const payload = { email: user.email, sub: user.user_id };

        return {
            success: true,
            data: {
                user,
                acces_token: this.jwtService.sign(payload),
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

    async changePassword(email: string, code: string, password: string): Promise<any> {
        try {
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

            const codeVerification = await this.verificationCodeRepository.findOne({
                where: { code, email: email },
            });

            if (!codeVerification) {
                return {
                    success: false,
                    errors: [{
                        code: 'code',
                        message: 'Code is invalid',
                    }],
                };
            }

            const newPassword = await bcrypt.hash(code, 10);
            user.password = newPassword;

            await this.verificationCodeRepository.remove(codeVerification);
            await this.userRepository.save(user);
            await this.verificationCodeService.sendMail(email, 'Password Changed', 'Your password has been changed');

            return {
                success: true,
                data: {
                    email: email,
                },
                message: 'Password changed',
            };
        } catch (error) {
            return {
                success: false,
                errors: [{
                    code: 'error',
                    message: error.message,
                }],
            };
        }

    }
}