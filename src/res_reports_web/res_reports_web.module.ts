import { Module } from '@nestjs/common';
import { ReportsService } from './res_reports_web.service';
import { ReportsController } from './res_reports_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_reports_web } from './res_reports_web.entity';
import { VerificationCodeModule } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.module';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([res_reports_web, res_partner_verification_code_web]), VerificationCodeModule],
  providers: [ReportsService],
  controllers: [ReportsController]
})
export class ReportsModule {}
