import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { res_partner_web } from './res_partner_web.entity';
import { CreateUserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import { ClientesService } from 'src/external-api/clientes/clientes.service';
import { AuthService } from 'src/auth/auth.service';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(res_partner_web)
        private readonly userRepository: Repository<res_partner_web>,
        @InjectRepository(res_partner_verification_code_web)
        private readonly verificationCodeRepository: Repository<res_partner_verification_code_web>,
        @InjectRepository(res_partner_session_web)
        private readonly sessionsRepository: Repository<res_partner_session_web>,
        private readonly ClientesService: ClientesService,
        private readonly auth: AuthService,
    ) { }

    async create(createUserDto: CreateUserDto, code: string): Promise<any> {
        try {
            console.log('Verifying code:', code, 'for email:', createUserDto.email);

            const isPhoneExist = await this.userRepository.findOne({ where: { phone: createUserDto.phone } });

            if (isPhoneExist) {
                return {
                    success: false,
                    error: {
                        noCode: 430,
                        code: 'telephone',
                        message: 'Telephone already exists',
                    },
                };
            }


            const isMobileExist = await this.userRepository.findOne({ where: { mobile: createUserDto.mobile } });

            if (isMobileExist) {
                return {
                    success: false,
                    error: {
                        noCode: 431,
                        code: 'mobile',
                        message: 'Mobile already exists',
                    },
                };
            }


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

            console.log('Verification passed');
            const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
            const user = this.userRepository.create({ ...createUserDto, password: hashedPassword });

            const userForExternalApi = {
                name: user.name,
                username: user.username,
                phone: user.phone,
                mobile: user.mobile,
            };

            let response: any;
            let response_user: any;

            console.log('Data:', userForExternalApi);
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
            // lo voy a cambiar por  odoo_partner_id, la base de datos esta actualizada o esto es lo que no esta actualizado?
            // user.odoo_id = response.result.id;
            user.odoo_partner_id = response.result.id;
            const odoo_token = response.result.token;
            await this.userRepository.save(user);
            response_user = await this.userRepository.save(user)
            await this.verificationCodeRepository.remove(codeVerification);
            await this.auth.loginFirstTime(user.email, odoo_token);

            return {
                success: true,
                data: response_user,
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

    //agregado phone y mobile, cambiando sus referencias y agregando a la enttity res_partner_web
    async update(token: string, first_name: string, last_name: string, phone: string, mobile:string): Promise<any> {
        try {
            const session = await this.sessionsRepository.findOne({ where: { session_token: token } });

            if (!session) {
                return {
                    success: false,
                    errors: [{
                        code: 'session',
                        message: 'Session not found',
                    }],
                };
            }

            //   const user = await this.userRepository.findOne({ where: { user_id: session.user_id } });
            //   malas referencias, no se usa user_id, se usa res_partner_id
            const user = await this.userRepository.findOne({ where: { res_partner_id: session.res_partner_id } });

            if (!user) {
                return {
                    success: false,
                    errors: [{
                        code: 'user',
                        message: 'User not found',
                    }],
                };
            }

            user.first_name = first_name;
            user.last_name = last_name;
            //user.telephone = telephone;
            user.phone = phone;
            user.mobile = mobile;


            return {
                success: true,
                data: await this.userRepository.save(user),
                message: 'User updated',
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