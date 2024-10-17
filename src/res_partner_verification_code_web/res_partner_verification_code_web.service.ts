import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { res_partner_verification_code_web } from './res_partner_verification_code_web.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class VerificationCodeService {
    private transporter: nodemailer.Transporter;

    constructor(
        @InjectRepository(res_partner_verification_code_web)
        private readonly verificationCodeRepository: Repository<res_partner_verification_code_web>,
    ) {
        this.transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com',
            port: 465,
            secure: true,
            auth: {
                user: 'angelmurillov60@gmail.com',
                pass: 'ucahkxqrcfelausf',
            }
        });
    }

    public async sendMail(to: string, subject: string, text: string) {
        try {
            const info = await this.transporter.sendMail({ from: 'angelmurillov60@gmail.com', to, subject, text });
            console.log('Correo enviado: %s', info.messageId);
            return {
                success: true,
                message: 'Email sent',
            }
        } catch (error) {
            return {
                success: false,
                message: 'Error sending email',
            }
        }
    }

    private async saveVerificationCode(email: string, code: string) {
        try {
            const existingCode = await this.verificationCodeRepository.findOne({ where: { email } });
            if (existingCode) {
                await this.verificationCodeRepository.remove(existingCode);
                console.log('El código de verificación existente ha sido eliminado.');
            }

            const verificationCode = this.verificationCodeRepository.create({ email, code });
            return {
                success: true,
                data: await this.verificationCodeRepository.save(verificationCode),
                message: 'Verification code saved',
            }
        } catch (error) {
            return {
                success: false,
                message: 'Error saving verification code',
            }
        }
    }

    async sendVerificationCode(to: string) {
        try {
            const code = Math.random().toString().slice(2, 9);
            await this.saveVerificationCode(to, code);
            await this.sendMail(to, 'Verification Code', `Your verification code is: ${code}`);
            return { 
                success: true,
                message: 'Verification code sent',
            };
        } catch (error) {
            return {
                success: false,
                message: 'Error sending verification code',
            };
        }
    }
}
