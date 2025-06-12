import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity()
export class sale_order_web {
    @PrimaryGeneratedColumn()
    sale_order_web_id: number;

    @Column()
    partner_web_id: number;

    @Column()
    partner_invoice_web_id: number;

    @Column()
    partner_shipping_web_id: number;

    @Column()
    number_oc: string;

    @Column()
    customer_due_amt: number;

    @Column()
    warehouse_web_id: number;

    @Column()
    location_web_id: number;

    @Column()
    total_receivable: number;

    @Column()
    status: string;

    @Column()
    folio_ecommerce: string;

    @Column()
    folio_odoo: string;

    @Column()
    sale_odoo_id: number;

    @CreateDateColumn()
    date: Date;

    @Column()
    date_order: Date;

    @Column()
    delivery_type: string;
}