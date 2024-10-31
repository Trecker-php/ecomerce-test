import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class product_product_web {

    @PrimaryGeneratedColumn()
    product_id: number;

    @Column()
    name: string;

    @Column()
    default_code: string;

    @Column()
    list_price: number;

    @Column()
    uom_id: number;

    @Column()
    categ_id: number;

    @Column()
    odoo_id: number;

    @Column()
    created_at: Date;

    @Column()
    updated_at: Date;
}
