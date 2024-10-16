import { Module } from '@nestjs/common';
import { StoresService } from './stores.service';
import { StoresController } from './stores.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Stores } from './stores.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Stores])],
  providers: [StoresService],
  controllers: [StoresController]
})
export class StoresModule {}
