import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/res_partner_web/res_partner_web.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { res_partner_verification_code_web } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { VerificationCodeModule } from 'src/res_partner_verification_code_web/res_partner_verification_code_web.module';
import { SessionsModule } from 'src/res_partner_session_web/res_partner_session_web.module';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import { ClientesService } from 'src/external-api/clientes/clientes.service';

@Module({
  imports: [
    UserModule, 
    VerificationCodeModule,
    SessionsModule,
    TypeOrmModule.forFeature([res_partner_web, res_partner_verification_code_web, res_partner_session_web]),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '48h' },
      global: true,
    }),
  ],  
  providers: [AuthService, ClientesService],
  controllers: [AuthController],
  exports: [AuthService]
})
export class AuthModule {}

