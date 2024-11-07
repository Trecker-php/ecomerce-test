import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('product_product_web')
export class product_product_web {

    @PrimaryGeneratedColumn()
    product_id: number;

    @Column()
    name: string;

    @Column()
    default_code: string;

    @Column({ type: 'numeric', precision: 90, scale: 20 })
    list_price: number;

    @Column()
    uom_id: number;

    @Column()
    categ_id: number;

    @Column()
    odoo_product_id: number;

    @Column({ nullable: true })
    barcode: string;

    @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    @Column("text", { array: true })
    img: string[];

    @Column()
    description: string;

    @Column()
    discount: number;

    @Column()
    title: string;
}
