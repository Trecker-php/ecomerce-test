import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { VerificationCode } from 'src/verification_code/verification_code.entity';
import { VerificationCodeModule } from 'src/verification_code/verification_code.module';

@Module({
  imports: [
    UserModule, 
    VerificationCodeModule,
    TypeOrmModule.forFeature([User, VerificationCode]),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '48h' },
      global: true,
    }),
  ],  
  providers: [AuthService],
  controllers: [AuthController],
  exports: [AuthService]
})
export class AuthModule {}

