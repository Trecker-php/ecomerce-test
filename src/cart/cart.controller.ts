import { Body, Controller, Post, Headers, Get, Delete } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
    constructor(private readonly cartServices: CartService) {}

    @Post('delivery-type-web')
    async deliveryTypeWeb(@Headers('Authorization') token: string, @Body('delivery_type') delivery_type: string): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        if (!tokenC) {
            return {
                message: 'Token is missing',
                error: 'Token is missing'
            }
        }

        return await this.cartServices.deliveryTypeWeb(tokenC, delivery_type);
    }
    @Post('sale-order-web')
    async saleOrderWeb(@Headers('Authorization') token: string, @Body('finish') finish: any): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        // bypass de prueba para pedidos sin token (invitado)
        // if (!tokenC) {
        //     return {
        //         message: 'Token is missing',
        //         error: 'Token is missing'
        //     }
        // }

        return await this.cartServices.saleOrderWeb(tokenC, finish);
    }
    @Post('sale-order-line-web')
    async addProduct(@Body('product_odoo_id') product_odoo_id: number, @Body('name') name: string, @Body('price_unit') price_unit: number, @Headers('Authorization') token: string, @Body('product_uom_qty') qty: number, @Body('img') img: string[],@Body('color') color: string,@Body('colorName') colorName: string): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        if (!tokenC) {
            return {
                message: 'Token is missing',
                error: 'Token is missing'
            }
        }

        return await this.cartServices.saleOrderLineWeb(product_odoo_id, name, price_unit, tokenC, qty,img,color,colorName);
    }

    @Get('sale-orders')
    async getSaleOrders(@Headers('Authorization') token: string): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        if (!tokenC) {
            return {
                message: 'Token is missing',
                error: 'Token is missing'
            }
        }

        return await this.cartServices.getSaleOrders(tokenC);
    }

    @Get('products')
    async getProducts(@Headers('Authorization') token: string): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        if (!tokenC) {
            return {
                message: 'Token is missing',
                error: 'Token is missing'
            }
        }

        return await this.cartServices.getCart(tokenC);
    }

    @Delete('deleteItemCart')
    async deleteProduct(@Body('sale_order_line_id') sale_order_line_id: number, @Headers('Authorization') token: string): Promise<any> {
        const tokenC = token ? token.split(' ')[1] : null;
        if (!tokenC) {
            return {
                message: 'Token is missing',
                error: 'Token is missing'
            }
        }

        return await this.cartServices.deleteItemCart(sale_order_line_id, tokenC);
    }
}
