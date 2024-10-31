import { Module } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { product_product_web } from './product_product_web.entity';

@Module({
  imports: [TypeOrmModule.forFeature([product_product_web])],
  providers: [ProductosService],
  controllers: [ProductosController]
})
export class ProductosModule {}
