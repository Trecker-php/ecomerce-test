import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_partner_web } from './res_partner_web.entity';
import { UserController } from './res_partner_web.controller';
import { UserService } from './res_partner_web.service';
import { VerificationCodeModule } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.module';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity'; 
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import { SessionsModule } from 'src/res_partner_session_web/res_partner_session_web.module';
import { ExternalApiService } from 'src/external-api/external-api.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([res_partner_web, res_partner_verification_code_web, res_partner_session_web]), 
        VerificationCodeModule,
        SessionsModule,
    ],
    providers: [UserService, ExternalApiService],
    controllers: [UserController],
})
export class UserModule {}
