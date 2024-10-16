import { Module } from '@nestjs/common';
import { RecaptchaModule } from './recaptcha/recaptcha.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { UserModule } from './user/user.module';
import { User } from './user/user.entity';
import { AuthModule } from './auth/auth.module';
import { VerificationCode } from './verification_code/verification_code.entity';
import { VerificationCodeModule } from './verification_code/verification_code.module';
import { AddressModule } from './address/address.module';
import { Address } from './address/address.entity';
import { SessionsModule } from './sessions/sessions.module';
import { Sessions } from './sessions/sessions.entity';
import { StoresModule } from './stores/stores.module';
import { DepartamentsModule } from './departaments/departaments.module';
import { ReportsModule } from './reports/reports.module';
import { Stores } from './stores/stores.entity';
import { Departaments } from './departaments/departaments.entity';
import { Reports } from './reports/reports.entity';

@Module({
  imports: [
    RecaptchaModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'murillo',
      password: '1234',
      database: 'e-commerce',
      entities: [User, VerificationCode, Address, Sessions, Stores, Departaments, Reports],
      synchronize: false,
    }), UserModule, AuthModule, VerificationCodeModule, AddressModule, SessionsModule, StoresModule, DepartamentsModule, ReportsModule],
  controllers: [],
  providers: [],
})
export class AppModule {
  constructor(private dataSource: DataSource) { }
}
