import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { res_reports_web } from './res_reports_web.entity';
import { Repository } from 'typeorm';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { VerificationCodeService } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.service';

@Injectable()
export class ReportsService {
    constructor(
        @InjectRepository(res_reports_web)
        private readonly reportsRepository: Repository<res_reports_web>,
        @InjectRepository(res_partner_verification_code_web)
        private readonly verificationCodeRepository: Repository<res_partner_verification_code_web>,
        private verificationCodeService: VerificationCodeService
    ) { }

    async findAll() {
        try {
            const reports = await this.reportsRepository.find();

            if (!reports) {
                return {
                    status: 404,
                    message: 'Reportes no encontrados',
                    data: null
                }
            }

            return {
                status: 200,
                message: 'Reportes encontrados',
                data: reports
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }

    async create(name_store: string, name_departament: string, email_departament: string, user_name: string, user_phone: string, user_email: string, report_title: string, report_message: string) {
        try {

            if (!name_store || !name_departament || !email_departament || !user_name || !user_phone || !user_email || !report_title || !report_message) {
                return {
                    status: 400,
                    message: 'Faltan campos',
                    data: null
                }
            }

            const report = new res_reports_web();

            report.name_store = name_store;
            report.name_departament = name_departament;
            report.email_departament = email_departament;
            report.user_name = user_name;
            report.user_phone = user_phone;
            report.report_title = report_title;
            report.report_message = report_message;
            report.user_email = user_email;

            const template = 'Se ha creado un nuevo reporte en la tienda ' + name_store + ' en el departamento de ' + name_departament + ' con el título ' + report_title + ' y el mensaje ' + report_message + ' por el usuario ' + user_name + ' con el correo ' + user_email + ' y el teléfono ' + user_phone;

            await this.reportsRepository.save(report);
            await this.verificationCodeService.sendMail(report.email_departament, report.report_title, template);

            return {
                status: 201,
                message: 'Reporte creado',
                data: report
            }
        } catch (error) {
            return {
                status: 500,
                message: 'Error',
                data: error
            }
        }
    }
}
