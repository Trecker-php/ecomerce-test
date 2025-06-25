import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { product_product_web } from '../productos/product_product_web.entity';
@Entity('product_category_web')
export class product_category_web {
    @PrimaryGeneratedColumn()
    categ_id: number;

    @Column()
    odoo_category_id: number;

    @Column()
    name: string;

    @Column()
    complete_name: string;

    @Column()
    odoo_parent_id: number;
    
    @Column()
    parent_path: string;
    
    @Column()
    description: string;
    
    @OneToMany(()=> product_product_web, product_product_web => product_product_web.categ_id)
    products: product_product_web[];


}