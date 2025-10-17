import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class sale_order_line_web {
    @PrimaryGeneratedColumn()
    sale_order_line_id: number;

    @Column()
    product_odoo_id: number;

    @Column()
    name: string;

    @Column()
    product_uom_qty: number;

    @Column("text",{ array: true })
    img: string[];

    @Column()
    product_uom_id: number;

    @Column({ type: 'numeric', precision: 10, scale: 2 })
    price_unit: number;

    @Column()
    purchase_price: number;

    @Column()
    tax_id: number;

    @Column()
    quantity_currently: number;
    
    @Column()
    color: string;
    
    @Column()
    colorname:string;

    @Column()
    discount: number;

    @Column()
    product_promotion_id: number;

    @Column()
    combo_promotion_lne_id: number;

    @Column()
    sale_order_web_id: number;
}