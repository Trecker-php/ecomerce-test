import { Body, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { res_partner_web } from './res_partner_web.entity';
import { CreateUserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(res_partner_web)
        private readonly userRepository: Repository<res_partner_web>,
        @InjectRepository(res_partner_verification_code_web)
        private readonly verificationCodeRepository: Repository<res_partner_verification_code_web>,
        @InjectRepository(res_partner_session_web)
        private readonly sessionsRepository: Repository<res_partner_session_web>,
    ) { }

    async create(createUserDto: CreateUserDto, code: string): Promise<any> {
        try {
            console.log('Verifying code:', code, 'for email:', createUserDto.email);

            const isTelephoneExist = await this.userRepository.findOne({ where: { telephone: createUserDto.telephone } });

            if (isTelephoneExist) {
                return {
                    success: false,
                    error: {
                        noCode: 430,
                        code: 'telephone',
                        message: 'Telephone already exists',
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

            console.log('Verification passed');
            const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
            const user = this.userRepository.create({ ...createUserDto, password: hashedPassword });

            await this.verificationCodeRepository.remove(codeVerification);
            return {
                success: true,
                data: await this.userRepository.save(user),
                message: 'User created',
            };
        }
        catch (error) {
            return {
                success: false,
                message: 'Error creating user',
            }
        }
    }

    async update(token: string, first_name: string, last_name: string, telephone: string): Promise<any> {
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

            const user = await this.userRepository.findOne({ where: { user_id: session.user_id } });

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
            user.telephone = telephone;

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