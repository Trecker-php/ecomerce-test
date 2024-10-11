import { Module } from '@nestjs/common';
import { VerificationCodeService } from './verification_code.service';
import { VerificationCodeController } from './verification_code.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VerificationCode } from './verification_code.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VerificationCode])],
  providers: [VerificationCodeService],
  controllers: [VerificationCodeController],
  exports: [VerificationCodeService]
})
export class VerificationCodeModule { }
