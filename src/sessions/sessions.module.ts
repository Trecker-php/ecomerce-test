import { Module } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sessions } from './sessions.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sessions])],
  providers: [SessionsService],
  exports: [SessionsService],
})
export class SessionsModule {}
