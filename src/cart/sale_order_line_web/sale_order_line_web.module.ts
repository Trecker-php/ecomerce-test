import { Module } from '@nestjs/common';
import { SaleOrderLineWebController } from './sale_order_line_web.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { sale_order_line_web } from './sale_order_line_web.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([sale_order_line_web]),
  ],
  providers: [],
  controllers: [SaleOrderLineWebController]
})
export class SaleOrderLineWebModule {}
