import { Module } from '@nestjs/common';
import { VerificationCodeService } from './res_partner_verification_code_web.service';
import { VerificationCodeController } from './res_partner_verification_code_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_partner_verification_code_web } from './res_partner_verification_code_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([res_partner_verification_code_web])],
  providers: [VerificationCodeService],
  controllers: [VerificationCodeController],
  exports: [VerificationCodeService]
})
export class VerificationCodeModule { }
