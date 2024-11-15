import { Module } from '@nestjs/common';
import { SaleOrderWebController } from './sale_order_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { sale_order_web } from './sale_order_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([sale_order_web])],
  controllers: [SaleOrderWebController],
  providers: [],
})
export class SaleOrderWebModule {}
