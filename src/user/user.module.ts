import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { VerificationCodeModule } from 'src/verification_code/verification_code.module';
import { VerificationCode } from 'src/verification_code/verification_code.entity'; 
import { Sessions } from 'src/sessions/sessions.entity';
import { SessionsModule } from 'src/sessions/sessions.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([User, VerificationCode, Sessions]), 
        VerificationCodeModule,
        SessionsModule,
    ],
    providers: [UserService],
    controllers: [UserController],
})
export class UserModule {}
