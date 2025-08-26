import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { VerificationCodeService } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.service';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import { CreateUserDto } from 'src/dto/user.dto';
import { ClientesService } from 'src/external-api/clientes/clientes.service';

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
        private readonly ClientesService: ClientesService,

    ) { }

    async login(email: string, password: string): Promise<any> {
        try {
            const user = await this.userRepository.findOne({ where: { email } });
            if (!user) {
                return {
                    success: false,
                    errors: {
                        code: 'email',
                        message: 'User not found',
                    },
                };
            }

            const session = await this.sessionsRepository.findOne({ where: { res_partner_id: user.res_partner_id } });
            
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return {
                    success: false,
                    errors: {
                        code: 'password',
                        message: 'Password is incorrect',
                    },
                };
            }

            //quitare las cosas que dependan de odoo aqui tambien por mientras 

            // sacar odoo_id de user
            const odoo_id = user.odoo_partner_id;

            // hacer request a odoo para obtener token
            let response: any;

            response = await this.ClientesService.getToken(odoo_id);

            if (!response) {
                return {
                    success: false,
                    errors: {
                        code: 'external_api',
                        message: 'Error getting token from external api',
                    },
                };
            }


            // aceder al 500
            const statusCode = response?.result?.[1];

            if (statusCode === 500) {
                return {
                    success: false,
                    errors: {
                        code: 'external_api',
                        message: 'Error getting token from external api',
                        message_external: response,
                    },
                };
            }
           
            // guardar token en sesion
            const odoo_token = response.result.token;            

            const payload = { email: user.email, sub: user.res_partner_id };
            const token = this.jwtService.sign(payload);


            await this.sessionsRepository.save({ res_partner_id: user.res_partner_id, session_token: token, odoo_token: odoo_token,created_at: new Date(), expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000) });
            //await this.sessionsRepository.save({ res_partner_id: user.res_partner_id, session_token: "test", odoo_token: "test",created_at: new Date(), expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000) });

            await this.verificationCodeService.sendMail(email, 'Login', 'You have logged in');
            if (session) {
                await this.sessionsRepository.remove(session);
            }
            return {
                success: true,
                data: {
                    user,
                      access_token: token,
                    odoo_token: odoo_token,
                },
                message: 'User logged in',
            };
        } catch (error) {
            return {
                success: false,
                errors: {
                    code: 'error',
                    message: error.message,
                    error: error,
                },
            }
        }
    }

    async loginFirstTime(email: string, odoo_token: string): Promise<any> {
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

            const session = await this.sessionsRepository.findOne({ where: { res_partner_id: user.res_partner_id } });
            if (session) {
                await this.sessionsRepository.remove(session);
            }

            const payload = { email: user.email, sub: user.res_partner_id };
            const token = this.jwtService.sign(payload);

            await this.sessionsRepository.save({ res_partner_id: user.res_partner_id, session_token: token, odoo_token: odoo_token,created_at: new Date(), expires_at: new Date(Date.now() + 48 * 60 * 60 * 1000) });

            await this.verificationCodeService.sendMail(email, 'Login', 'You have logged in');
            return {
                success: true,
                data: {
                    user,
                    access_token: token,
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

            if (!session) {
                return {
                    success: false,
                    errors: {
                        code: 'token',
                        session: session,
                        message: 'Token invalid',
                        token: token,
                    },
                }
            }

            const user = await this.userRepository.findOne({ where: { res_partner_id: session.res_partner_id } });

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
            const user = await this.userRepository.findOne({ where: { res_partner_id: session.res_partner_id } });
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

    async register(createUserDto: CreateUserDto, code: string): Promise<any> {
        try {
            //quite cosas para que no dependiera de oddo ni ngrok


            // const isPhoneExist = await this.userRepository.findOne({ where: { phone: createUserDto.phone } });

            // if (isPhoneExist) {
            //     return {
            //         success: false,
            //         error: {
            //             noCode: 430,
            //             code: 'telephone',
            //             message: 'Telephone already exists',
            //         },
            //     };
            // }


            // const isMobileExist = await this.userRepository.findOne({ where: { mobile: createUserDto.mobile } });

            // if (isMobileExist) {
            //     return {
            //         success: false,
            //         error: {
            //             noCode: 431,
            //             code: 'mobile',
            //             message: 'Mobile already exists',
            //         },
            //     };
            // }


            const codeVerification = await this.verificationCodeRepository.findOne({
                where: { code, email: createUserDto.email },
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

            const userExist = await this.userRepository.findOne({ where: { username: createUserDto.username } });

            if (userExist) {
                return {
                    success: false,
                    errors: [{
                        code: 'username',
                        message: 'Username already exists',
                    }],
                };
            }

            const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
            const user = this.userRepository.create({ ...createUserDto, password: hashedPassword });

            const userForExternalApi = {
                name: user.name,
                username: user.username,
                email:  user.email,
                // phone: user.phone,
                // mobile: user.mobile,
            };

            let response: any;
            let response_user: any;

            response = await this.ClientesService.postClient(userForExternalApi);

            if (!response) {
                return {
                    success: false,
                    errors: [{
                        code: 'external_api',
                        message: 'Error creating user in external api',
                    }],
                };
            }

            // aceder al 500
            const statusCode = response?.result?.[1];

            if (statusCode === 500) {
                return {
                    success: false,
                    errors: [{
                        code: 'external_api',
                        message: 'Error creating user in external api',
                        message_external: response,
                    }],
                };
            }

            // updated user with odoo id
            user.odoo_partner_id = response.result.id;
            const odoo_token = response.result.token;
            await this.userRepository.save(user);
            response_user = await this.userRepository.save(user)
            await this.verificationCodeRepository.remove(codeVerification);
            const session = await this.loginFirstTime(user.email, "12121");

            return {
                success: true,
                data: session,
                data_odoo: response,
                message: 'User created',
            };
        }
        catch (error) {
            return {
                success: false,
                message: 'Error creating user',
                m: error.message
            }
        }
    }
}