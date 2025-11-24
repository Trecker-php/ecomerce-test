import { Module } from '@nestjs/common';
import { RecaptchaModule } from './recaptcha/recaptcha.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { UserModule } from './res_partner_web/res_partner_web.module';
import { res_partner_web } from './res_partner_web/res_partner_web.entity';
import { AuthModule } from './auth/auth.module';
import { res_partner_verification_code_web } from './res_partner_verification_code_web/res_partner_verification_code_web.entity';
import { VerificationCodeModule } from './res_partner_verification_code_web/res_partner_verification_code_web.module';
import { AddressModule } from './res_partner_address_web/res_partner_address_web.module';
import { res_partner_address_web } from './res_partner_address_web/res_partner_address_web.entity';
import { SessionsModule } from './res_partner_session_web/res_partner_session_web.module';
import { res_partner_session_web } from './res_partner_session_web/res_partner_session_web.entity';
import { StoresModule } from './res_warehouse_web/res_warehouse_web.module';
import { DepartamentsModule } from './res_departaments_web/res_departaments_web.module';
import { ReportsModule } from './res_reports_web/res_reports_web.module';
import { res_warehouse_web } from './res_warehouse_web/res_warehouse_web.entity';
import { res_departaments_web } from './res_departaments_web/res_departaments_web.entity';
import { res_reports_web } from './res_reports_web/res_reports_web.entity';
import { VentasModule } from './external-api/ventas/ventas.module';
import { ProductosModule } from './external-api/productos/productos.module';
import { ClientesModule } from './external-api/clientes/clientes.module';
import { product_product_web } from './external-api/productos/product_product_web.entity';
import { AlmacenModule } from './external-api/almacen/almacen.module';
import { SaleOrderWebModule } from './cart/sale_order_web/sale_order_web.module';
import { SaleOrderLineWebModule } from './cart/sale_order_line_web/sale_order_line_web.module';
import { CartController } from './cart/cart.controller';
import { CartModule } from './cart/cart.module';
import { sale_order_line_web } from './cart/sale_order_line_web/sale_order_line_web.entity';
import { sale_order_web } from './cart/sale_order_web/sale_order_web.entity';
import { product_category_web } from './external-api/categorias/category.entity';
import { ConfigModule } from '@nestjs/config';
import { InspectorModule } from './external-api/inspector-tempora/inspector.module';


@Module({
  imports: [
    RecaptchaModule,
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'dev',
      password: '1234',
      database: 'e-commerce',
      entities: [res_partner_web, res_partner_verification_code_web, res_partner_address_web, res_partner_session_web, res_warehouse_web, res_departaments_web, res_reports_web, product_product_web,product_category_web ,sale_order_line_web, sale_order_web],
      synchronize: false,
    }), UserModule, AuthModule, VerificationCodeModule, AddressModule, SessionsModule, StoresModule, DepartamentsModule, ReportsModule, VentasModule, ProductosModule, ClientesModule, AlmacenModule, SaleOrderWebModule, SaleOrderLineWebModule, CartModule,InspectorModule],
  controllers: [CartController],
})
export class AppModule {
  constructor(private dataSource: DataSource) { }
}
