import { Module } from '@nestjs/common';
import { AddressService } from './res_partner_address_web.service';
import { AddressController } from './res_partner_address_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_partner_address_web } from './res_partner_address_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import { SessionsModule } from 'src/res_partner_session_web/res_partner_session_web.module';

@Module({
  imports: [TypeOrmModule.forFeature([res_partner_address_web, res_partner_session_web]), SessionsModule],
  providers: [AddressService],
  controllers: [AddressController],
  exports: [AddressService],
})
export class AddressModule {}
