import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { VerificationCode } from './verification_code.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class VerificationCodeService {
    private transporter: nodemailer.Transporter;

    constructor(
        @InjectRepository(VerificationCode)
        private readonly verificationCodeRepository: Repository<VerificationCode>,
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
    private async sendMail(to: string, subject: string, text: string) {
        try {
            const info = await this.transporter.sendMail({ from: 'angelmurillov60@gmail.com', to, subject, text });
            console.log('Correo enviado: %s', info.messageId);
            return info;
        } catch (error) {
            console.error('Error al enviar el correo: %s', error);
            throw error;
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
            return this.verificationCodeRepository.save(verificationCode);
        } catch (error) {
            console.error('Error al guardar el código de verificación:', error);
            throw error;
        }
    }

    async sendVerificationCode(to: string) {
        try {
            const code = Math.random().toString().slice(2, 9);
            await this.saveVerificationCode(to, code);
            await this.sendMail(to, 'Verification Code', `Your verification code is: ${code}`);
            return { code };
        } catch (error) {
            console.error('Error sending verification code:', error);
            throw error;
        }
    }
}
