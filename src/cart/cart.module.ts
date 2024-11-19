import { Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { SaleOrderLineWebModule } from './sale_order_line_web/sale_order_line_web.module';
import { SaleOrderWebModule } from './sale_order_web/sale_order_web.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { sale_order_line_web } from './sale_order_line_web/sale_order_line_web.entity';
import { sale_order_web } from './sale_order_web/sale_order_web.entity';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { product_product_web } from 'src/external-api/productos/product_product_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';

@Module({
    imports: [TypeOrmModule.forFeature([
        sale_order_line_web,
        sale_order_web,
        res_partner_web,
        product_product_web,
        res_partner_session_web
    ]) ,SaleOrderLineWebModule, SaleOrderWebModule],
    providers: [CartService],
    controllers: [CartController],
    exports: [CartService]
})
export class CartModule {}
