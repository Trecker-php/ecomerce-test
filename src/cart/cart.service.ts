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


    async saleOrderWeb(token: string): Promise<any> {
        try {
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });
            
            if (!sessionExists) {
                return {
                    message: 'Session does not exist',
                    error: 'Session does not exist'
                }
            }

            const partner_web_id = sessionExists.res_partner_id;
            
            const partnerExists = await this.resPartnerWebRepository.findOne({ where: { res_partner_id: partner_web_id } });

            if (!partnerExists) {
                return {
                    message: 'Partner does not exist',
                    error: 'Partner does not exist'
                }
            }

            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            if (saleOrder) {
                return {
                    message: 'Sale order already exists',
                    error: 'Sale order already exists'
                }
            }

            await this.saleOrderWebRepository.save({
                partner_web_id: partner_web_id,
                status: 'draft',
                date: new Date()
            });

            return {
                title: 'Sale order created',
                message: 'Sale order created',                
            }
        } catch (error) {
            return {
                message: 'Error creating sale order',
                error: error.message,
                errore: error              
            }
        }
    }


    async saleOrderLineWeb(product_odoo_id: number, name: string, price_unit: number, tokenC: string): Promise<any> {
        try {
            if (!name) {
                return {
                    message: 'Name is required',
                    error: 'Name is required'
                }
            }

            if (!price_unit) {
                return {
                    message: 'Price unit is required',
                    error: 'Price unit is required'
                }
            }

            const productExists = await this.productProductWebRepository.findOne({ where: { odoo_product_id: product_odoo_id } });

            if (!productExists) {
                return {
                    message: 'Product does not exist',
                    error: 'Product does not exist'
                }
            }

            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: tokenC } });

            if (!sessionExists) {
                return {
                    message: 'Session does not exist',
                    error: 'Session does not exist'
                }
            }

            const partner_web_id = sessionExists.res_partner_id;

            const saleOrderWebExists = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            if (!saleOrderWebExists) {
                return {
                    message: 'Sale order does not exist',
                    error: 'Sale order does not exist'
                }
            }

            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            
            await this.saleOrderLineWebRepository.save({
                sale_order_web_id: saleOrder.sale_order_web_id,
                product_odoo_id: product_odoo_id,
                name: name,
                price_unit: price_unit,
            });

            return {
                title: 'Sale order line created',
                message: 'Sale order line created',
            }
        } catch (error) {
            return {
                message: 'Error getting sale order line',
                error: error.message,
                a: error
            }
        }
    }

    async getCart(token: string): Promise<any> {
        try {
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });

            if (!sessionExists) {
                return {
                    message: 'Session does not exist',
                    error: 'Session does not exist'
                }
            }

            const partner_web_id = sessionExists.res_partner_id;

            const saleOrderWebExists = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            if (!saleOrderWebExists) {
                return {
                    message: 'Sale order does not exist',
                    error: 'Sale order does not exist'
                }
            }

            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            const saleOrderLines = await this.saleOrderLineWebRepository.find({ where: { sale_order_web_id: saleOrder.sale_order_web_id } });

            return {
                title: 'Cart',
                message: 'Cart',
                data: saleOrderLines
            }            
        } catch (error) {
            return {
                message: 'Error getting cart',
                error: error.message,
                a: error
            }
        }
    }

    async deleteItemCart(sale_order_line_id: number, token: string): Promise<any> {
        try {
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });

            if (!sessionExists) {
                return {
                    message: 'Session does not exist',
                    error: 'Session does not exist'
                }
            }

            const partner_web_id = sessionExists.res_partner_id;

            const saleOrderWebExists = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            if (!saleOrderWebExists) {
                return {
                    message: 'Sale order does not exist',
                    error: 'Sale order does not exist'
                }
            }

            const saleOrderLineExists = await this.saleOrderLineWebRepository.findOne({ where: { sale_order_line_id: sale_order_line_id } });

            if (!saleOrderLineExists) {
                return {
                    message: 'Item does not exist',
                    error: 'Item does not exist'
                }
            }

            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { sale_order_web_id: saleOrderLineExists.sale_order_web_id } });

            if (saleOrder.partner_web_id !== partner_web_id) {
                return {
                    message: 'Unauthorized',
                    error: 'Unauthorized'
                }
            }

            await this.saleOrderLineWebRepository.delete({ sale_order_line_id: sale_order_line_id });

            return {                
                title: 'Item deleted',
                success: true,
                message: 'Item deleted'
            }
        } catch (error) {
            return {
                message: 'Error deleting item',
                error: error.message,
                a: error
            }
        }
    }
}
