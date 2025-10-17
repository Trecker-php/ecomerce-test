import { join } from "path";
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";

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
    color: string;

    @Column()
    description: string;

    @Column()
    discount: number;

    @Column()
    use: number;

    @Column()
    prep: number;

    @Column()
    apli: number;

    @Column()
    tag: string;

    @Column()
    title: string;
    @ManyToOne(() => product_product_web, (product) => product.categ_id)
    @JoinColumn({name: 'categ_id'})
    categ: product_product_web;
}
