import { Module } from '@nestjs/common';
import { DepartamentsService } from './departaments.service';
import { DepartamentsController } from './departaments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Departaments } from './departaments.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Departaments])],
  providers: [DepartamentsService],
  controllers: [DepartamentsController]
})
export class DepartamentsModule {}
