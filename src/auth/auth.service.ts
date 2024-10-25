import { Injectable, Post, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { In, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { VerificationCodeService } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.service';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(res_partner_web)
        private readonly userRepository: Repository<res_partner_web>,
        private jwtService: JwtService,
        @InjectRepository(res_partner_verification_code_web)
        private readonly verificationCodeRepository: Repository<res_partner_verification_code_web>,
        private verificationCodeService: VerificationCodeService,
        @InjectRepository(res_partner_session_web)
        private readonly sessionsRepository: Repository<res_partner_session_web>,
    ) { }

    async login(email: string, password: string): Promise<any> {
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

            const session = await this.sessionsRepository.findOne({ where: { user_id: user.res_partner_id } });
            if (session) {
                await this.sessionsRepository.remove(session);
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

            const payload = { email: user.email, sub: user.res_partner_id };
            const token = this.jwtService.sign(payload);

            await this.sessionsRepository.save({ user_id: user.res_partner_id, session_token: token, created_at: new Date(), expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000) });
            await this.verificationCodeService.sendMail(email, 'Login', 'You have logged in');
            return {
                success: true,
                data: {
                    user,
                    acces_token: token,
                },
                message: 'User logged in',
            };
        } catch (error) {
            return {
                success: false,
                errors: {
                    code: 'error',
                    message: error.message,
                },
            }
        }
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
                    errors: {
                        code: 'email',
                        message: 'Usuario no encontrado',
                    },
                };
            }

            const codeVerification = await this.verificationCodeRepository.findOne({
                where: { code, email: email },
            });

            if (!codeVerification) {
                return {
                    success: false,
                    errors: {
                        code: 'code',
                        message: 'Codigo de verificacion invalido',
                    },
                };
            }

            const saltRounds = 10;
            const newPassword = await bcrypt.hash(password, saltRounds);
            user.password = newPassword;

            await this.verificationCodeRepository.remove(codeVerification);
            await this.userRepository.save(user);
            await this.verificationCodeService.sendMail(email, 'Password Changed', 'Your password has been changed');

            return {
                success: true,
                data: {
                    email: email,
                },
                message: 'La contraseña ha sido cambiada',
            };
        } catch (error) {
            return {
                success: false,
                errors: {
                    code: 'error',
                    message: error.message,
                },
            };
        }
    }

    async verifyToken(token: string): Promise<any> {
        try {
            if (!token) {
                return {
                    success: false,
                    errors: {
                        code: 'token',
                        message: 'Token invalid'
                    },
                }
            }

            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            const user = await this.userRepository.findOne({ where: { res_partner_id: session.user_id } });
            if (!session) {
                return {
                    success: false,
                    errors: {
                        code: 'token',
                        message: 'Token invalido',
                    },
                };
            }

            return {
                success: true,
                data: {
                    user,
                },
                message: 'Token valido',
            };
        } catch (error) {
            return {
                success: false,
                errors: {
                    code: 'error',
                    message: error.message,
                },
            }
        }
    }

    async logout(token: string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });
            const user = await this.userRepository.findOne({ where: { res_partner_id: session.user_id } });
            if (!session) {
                return {
                    success: false,
                    errors: {
                        code: 'token',
                        message: 'Token invalido',
                    },
                };
            }

            await this.verificationCodeService.sendMail(user.email, 'Sesión cerrada', 'Se ha cerrado la sesión');
            await this.sessionsRepository.remove(session);

            return {
                success: true,
                message: 'Sesion cerrada',
            };
        } catch (error) {
            return {
                success: false,
                errors: {
                    code: 'error',
                    message: error.message,
                },
            }
        }
    }
}