import { Module } from '@nestjs/common';
import { SessionsService } from './res_partner_session_web.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_partner_session_web } from './res_partner_session_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([res_partner_session_web])],
  providers: [SessionsService],
  exports: [SessionsService],
})
export class SessionsModule {}
