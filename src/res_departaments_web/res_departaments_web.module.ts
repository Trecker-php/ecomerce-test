import { Module } from '@nestjs/common';
import { DepartamentsService } from './res_departaments_web.service';
import { DepartamentsController } from './res_departaments_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_departaments_web } from './res_departaments_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([res_departaments_web])],
  providers: [DepartamentsService],
  controllers: [DepartamentsController]
})
export class DepartamentsModule {}
