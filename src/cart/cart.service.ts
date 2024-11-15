import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { sale_order_line_web } from './sale_order_line_web/sale_order_line_web.entity';
import { In, Repository } from 'typeorm';
import { sale_order_web } from './sale_order_web/sale_order_web.entity';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { product_product_web } from 'src/external-api/productos/product_product_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';

@Injectable()
export class CartService {
    constructor(
        @InjectRepository(sale_order_line_web)
        private saleOrderLineWebRepository: Repository<sale_order_line_web>,
        @InjectRepository(sale_order_web)
        private saleOrderWebRepository: Repository<sale_order_web>,
        @InjectRepository(res_partner_web)
        private resPartnerWebRepository: Repository<res_partner_web>,
        @InjectRepository(product_product_web)
        private productProductWebRepository: Repository<product_product_web>,
        @InjectRepository(res_partner_session_web)
        private resPartnerSessionWebRepository: Repository<res_partner_session_web>,
    ) {}

    async createCart(partner_web_id: number, product_odoo_id: number, name: string, price_unit: number): Promise<any> {
        try {

            // verify if the partner exists
            const partner = await this.resPartnerWebRepository.findOne({ where: { res_partner_id: partner_web_id } });

            if (!partner) {
                return {
                    message: 'Partner not found',
                    error: 'Partner not found'
                }
            }

            // verify if the product exists
            const product = await this.productProductWebRepository.findOne({ where: { odoo_product_id: product_odoo_id } });

            if (!product) {
                return {
                    message: 'Product not found',
                    error: 'Product not found'
                }
            }

            // verify if the session exists
            const session = await this.resPartnerSessionWebRepository.findOne({ where: { res_partner_id: partner_web_id } });

            if (!session) {
                return {
                    message: 'Session not found',
                    error: 'Session not found'
                }
            }

            // verify if the cart exists
            const cart = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            if (cart) {
                const cartLine = await this.saleOrderLineWebRepository.findOne({ where: { sale_order_web_id: cart.sale_order_web_id, product_odoo_id: product_odoo_id } });

                if (cartLine) {
                    return {
                        message: 'Product already in cart',
                        error: 'Product already in cart'
                    }
                }

                const newCartLine = this.saleOrderLineWebRepository.create({
                    product_odoo_id: product_odoo_id,
                    name: name,
                    product_uom_qty: 1,
                    product_uom_id: 1,
                    price_unit: price_unit,
                    purchase_price: product.list_price,
                    tax_id: 1,
                    quantity_currently: 1,
                    discount: 0,
                    product_promotion_id: 1,
                    combo_promotion_lne_id: 1,
                    sale_order_web_id: cart.sale_order_web_id
                });

                await this.saleOrderLineWebRepository.save(newCartLine);

                return {
                    message: 'Product added to cart',
                    data: newCartLine
                }
            } else {
                const newCart = this.saleOrderWebRepository.create({
                    partner_web_id: partner_web_id,
                    partner_invoice_id: partner_web_id,
                    partner_shipping_web_id: partner_web_id,
                    number_oc: '0001',
                    customer_due_amt: 0,
                    warehouse_web_id: 1,
                    location_web_id: 1,
                    total_receiable: 0,
                    status: 'draft',
                    folio_ecommerce: '0001',
                    folio_odoo: '0001',
                    sale_odoo_id: 1,
                    date_order: new Date()
                });

                await this.saleOrderWebRepository.save(newCart);

                const newCartLine = this.saleOrderLineWebRepository.create({
                    product_odoo_id: product_odoo_id,
                    name: name,
                    product_uom_qty: 1,
                    product_uom_id: 1,
                    price_unit: price_unit,
                    purchase_price: product.list_price,
                    tax_id: 1,
                    quantity_currently: 1,
                    discount: 0,
                    product_promotion_id: 1,
                    combo_promotion_lne_id: 1,
                    sale_order_web_id: newCart.sale_order_web_id
                });

                await this.saleOrderLineWebRepository.save(newCartLine);

                return {
                    message: 'Product added to cart',
                    data: newCartLine
                }
            }
        } catch (error) {
            return {
                message: 'Error creating cart',
                error: error.message                
            }
        }   
    }
}
