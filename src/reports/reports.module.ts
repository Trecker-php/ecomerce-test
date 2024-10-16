import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reports } from './reports.entity';
import { VerificationCodeModule } from 'src/verification_code/verification_code.module';
import { VerificationCode } from 'src/verification_code/verification_code.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Reports, VerificationCode]), VerificationCodeModule],
  providers: [ReportsService],
  controllers: [ReportsController]
})
export class ReportsModule {}
