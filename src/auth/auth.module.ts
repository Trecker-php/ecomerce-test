import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'src/user/user.entity';

@Module({
  imports: [UserModule, TypeOrmModule.forFeature([User])],  
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}

