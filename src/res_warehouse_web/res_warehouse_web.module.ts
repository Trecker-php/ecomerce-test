import { Module } from '@nestjs/common';
import { StoresService } from './res_warehouse_web.service';
import { StoresController } from './res_warehouse_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { res_warehouse_web } from './res_warehouse_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([res_warehouse_web])],
  providers: [StoresService],
  controllers: [StoresController]
})
export class StoresModule {}
