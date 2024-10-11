import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { VerificationCodeModule } from 'src/verification_code/verification_code.module';
import { VerificationCode } from 'src/verification_code/verification_code.entity'; 

@Module({
    imports: [
        TypeOrmModule.forFeature([User, VerificationCode]), 
        VerificationCodeModule
    ],
    providers: [UserService],
    controllers: [UserController],
})
export class UserModule {}
