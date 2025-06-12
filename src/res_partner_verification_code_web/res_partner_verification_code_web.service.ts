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
            host: 'smtp.zoho.com',
            port: 465,
            secure: true,
            auth: {
                user: 'auxdesarrollo3@pintacuario.mx',
                pass: '4Vb20v6wsT9v',
            }
        });
    }

    public async sendMail(to: string, subject: string, text: string) {
        try {
            const info = await this.transporter.sendMail({ from: 'auxdesarrollo3@pintacuario.mx', to, subject, text });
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
            console.log('Iniciando saveVerificationCode:', { email, code });
            
            const existingCode = await this.verificationCodeRepository.findOne({ where: { email } });
            console.log('Código existente:', existingCode);
            
            if (existingCode) {
                await this.verificationCodeRepository.remove(existingCode);
                console.log('Código anterior eliminado');
            }
    
            const verificationCode = this.verificationCodeRepository.create({ email, code });
            console.log('Nuevo código creado:', verificationCode);
            
            const savedCode = await this.verificationCodeRepository.save(verificationCode);
            console.log('Código guardado en BD:', savedCode);
    
            return {
                success: true,
                message: 'Verification code saved',
            }
        } catch (error) {
            // Agregar log del error específico
            console.error('Error al guardar el código:', error);
            return {
                success: false,
                message: 'Error saving verification code',
                error: error.message  // Agregar el mensaje de error específico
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
