import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { sale_order_line_web } from './sale_order_line_web/sale_order_line_web.entity';
import { In, Repository } from 'typeorm';
import { sale_order_web } from './sale_order_web/sale_order_web.entity';
import { res_partner_web } from 'src/res_partner_web/res_partner_web.entity';
import { product_product_web } from 'src/external-api/productos/product_product_web.entity';
import { res_partner_session_web } from 'src/res_partner_session_web/res_partner_session_web.entity';
import * as nodemailer from 'nodemailer';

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
    ) { }

    async saleOrderWeb(token: string, finish?: any): Promise<any> {
        try {
            const transporter = nodemailer.createTransport({ host: 'smtp.zoho.com', port: 465, secure: true, auth: { user: 'auxdesarrollo3@pintacuario.mx', pass: '4Vb20v6wsT9v' } });
            // solo enviar correo en compras de invitados
            if (!token && !!finish) {
                transporter.sendMail({
                    from: 'auxdesarrollo3@pintacuario.mx',
                    to: finish.email,
                    subject: 'Pinturas Acuario',
                    text: `Muchas gracias por tu compra. Su folio es: ${finish.folio_odoo}`
                });
                return { title: 'Sale order closed', message: 'Sale order closed', };
            };
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });
            const partner_web_id = sessionExists.res_partner_id;
            const partnerExists = await this.resPartnerWebRepository.findOne({ where: { res_partner_id: partner_web_id } });
            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            switch (true) {
                case !!saleOrder && !!finish:
                    await this.saleOrderWebRepository.update({ sale_order_web_id: saleOrder.sale_order_web_id }, {
                        status: 'done',
                        folio_odoo: finish.folio_odoo,
                        sale_odoo_id: finish.sale_odoo_id
                    });

                    transporter.sendMail({
                        from: 'auxdesarrollo3@pintacuario.mx',
                        to: partnerExists.email,
                        subject: 'Pinturas Acuario',
                        text: `Muchas gracias ${partnerExists.name} por tu compra. Su folio es: ${finish.folio_odoo}`
                    });

                    return {
                        title: 'Sale order closed',
                        message: 'Sale order closed',
                    };

                case !sessionExists:
                    return {
                        message: 'Session does not exist',
                        error: 'Session does not exist'
                    };

                case !partnerExists:
                    return {
                        message: 'Partner does not exist',
                        error: 'Partner does not exist'
                    };

                case !!saleOrder:
                    return {
                        message: 'Sale order already exists',
                        error: 'Sale order already exists'
                    };

            }

            await this.saleOrderWebRepository.save({
                partner_web_id: partner_web_id,
                status: 'draft',
                date: new Date()
            });

            return {
                title: 'Sale order created',
                message: 'Sale order created',
            };

        } catch (error) {
            return {
                message: 'Error creating sale order',
                error: error.message,
                errore: error
            }
        }
    }

    async deliveryTypeWeb(token: string, delivery_type: string): Promise<any> {
        try {
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });
            const partner_web_id = sessionExists.res_partner_id;
            const partnerExists = await this.resPartnerWebRepository.findOne({ where: { res_partner_id: partner_web_id } });
            const saleOrder = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });

            switch (true) {
                case !sessionExists:
                    return {
                        message: 'Session does not exist',
                        error: 'Session does not exist'
                    };

                case !partnerExists:
                    return {
                        message: 'Partner does not exist',
                        error: 'Partner does not exist'
                    };


                case !delivery_type:
                    return {
                        message: 'Delivery type missing',
                        error: 'Delivery type missing'
                    };

            }

            await this.saleOrderWebRepository.update({ sale_order_web_id: saleOrder.sale_order_web_id }, { delivery_type });

            return {
                title: 'Sale order updated',
                message: 'Sale order updated',
            };

        } catch (error) {
            return {
                message: 'Error creating sale order',
                error: error.message,
                errore: error
            }
        }
    }

    async saleOrderLineWeb(product_odoo_id: number, name: string, price_unit: number, tokenC: string, qty: number, img: string[], color: string, colorname: string): Promise<any> {
        try {
            const productExists = await this.productProductWebRepository.findOne({ where: { odoo_product_id: product_odoo_id } });
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: tokenC } });
            const partner_web_id = sessionExists.res_partner_id;
            const saleOrderWebExists = await this.saleOrderWebRepository.findOne({ where: { partner_web_id: partner_web_id, status: 'draft' } });
            const saleOrderLine = await this.saleOrderLineWebRepository.findOne({ where: { product_odoo_id: productExists.odoo_product_id, sale_order_web_id: saleOrderWebExists.sale_order_web_id } });
            switch (true) {


                case qty > 0:

                    await this.saleOrderLineWebRepository.update(
                        {
                            product_odoo_id: productExists.odoo_product_id,
                            sale_order_web_id: saleOrderWebExists.sale_order_web_id,
                        },
                        {
                            product_uom_qty: qty
                        }
                    );
                    return {
                        message: 'Product product_uom_qty updated',
                        error: 'Product product_uom_qty updated'
                    };
                case !name:
                    return {
                        message: 'Name is required',
                        error: 'Name is required'
                    };

                case !price_unit:
                    return {
                        message: 'Price unit is required',
                        error: 'Price unit is required'
                    };

                case !saleOrderLine:
                    await this.saleOrderLineWebRepository.save({
                        sale_order_web_id: saleOrderWebExists.sale_order_web_id,
                        product_odoo_id: product_odoo_id,
                        product_uom_qty: 1,
                        name: name,
                        img: productExists.img,
                        color: color,
                        colorname: colorname,
                        price_unit: price_unit,
                        discount: productExists.discount || 0
                    });
                    return {
                        title: 'Sale order line created',
                        color: color,
                        message: 'Sale order line created'
                    };

                case !sessionExists:
                    return {
                        message: 'Session does not exist',
                        error: 'Session does not exist'
                    };

                case !saleOrderWebExists:
                    return {
                        message: 'Sale order does not exist',
                        error: 'Sale order does not exist'
                    };

            }
            const existingLine = await this.saleOrderLineWebRepository.findOne({
                where: {
                    product_odoo_id: productExists.odoo_product_id,
                    sale_order_web_id: saleOrderWebExists.sale_order_web_id,
                    color: color 
                },
            });

            if (existingLine) {
                await this.saleOrderLineWebRepository.increment(
                    {
                        product_odoo_id,
                        sale_order_web_id: saleOrderWebExists.sale_order_web_id,
                        color: color,
                    },
                    'product_uom_qty',
                    1,
                );
            } else {
                await this.saleOrderLineWebRepository.save({
                    sale_order_web_id: saleOrderWebExists.sale_order_web_id,
                    product_odoo_id: product_odoo_id,
                    product_uom_qty: 1,
                    name: name,
                    img: productExists.img,
                    color: color,
                    colorname: colorname,
                    price_unit: price_unit,
                    discount: productExists.discount || 0
                });
            }


            return {
                title: 'Sale order line created',
                color: color,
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

    async getSaleOrders(token: string): Promise<any> {
        try {
            const sessionExists = await this.resPartnerSessionWebRepository.findOne({ where: { session_token: token } });
            const partner_web_id = sessionExists.res_partner_id;
            const partnerExists = await this.resPartnerWebRepository.findOne({ where: { res_partner_id: partner_web_id } });
            const saleOrders = await this.saleOrderWebRepository.find({ where: { partner_web_id: partner_web_id } });
            const orderIds = saleOrders.map((o: any) => o.sale_order_web_id);
            const saleOrdersLines = await this.saleOrderLineWebRepository.find({ where: { sale_order_web_id: In(orderIds) } });

            switch (true) {
                case !sessionExists:
                    return {
                        message: 'Session does not exist',
                        error: 'Session does not exist'
                    };

                case !partnerExists:
                    return {
                        message: 'Partner does not exist',
                        error: 'Partner does not exist'
                    };

                case !saleOrders:
                    return {
                        message: 'Sale order not exists',
                        error: 'Sale order not exists'
                    };

            }

            return {
                title: 'Sale order information',
                message: 'Sale orders',
                data: { saleOrders, saleOrdersLines }
            };
        } catch (error) {
            return {
                message: 'Unexpected error in Sale Order',
                error: error.message,
                errore: error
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
