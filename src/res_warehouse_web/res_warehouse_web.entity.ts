import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity('stock_warehouse_web')
export class res_warehouse_web {
    @PrimaryGeneratedColumn()
    stock_warehouse_id: number;

    @Column()
    name: string;

    @Column()
    internal_reference: number; 

    @Column()
    odoo_id: number;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    updated_at: Date;

    @Column('numeric', { precision: 30, scale: 20 })
    lat: string;

    @Column('numeric', { precision: 30, scale: 20 })
    lng: string; 

    @Column()
    description: string;

    @Column("text", { array: true })
    img: string[];
}