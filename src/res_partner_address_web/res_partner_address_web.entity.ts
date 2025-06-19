import { Entity, Column, PrimaryGeneratedColumn, Table } from "typeorm";

@Entity()
export class res_partner_address_web{

    @PrimaryGeneratedColumn()
    res_partner_address_web_id: number;
    
    @Column()
    name: string;

    @Column()
    street: string;

    @Column()
    number_street: string;

    @Column()
    neighborhood: string;

    @Column()
    zip_code: string;

    @Column()
    city: string;

    @Column()
    state: string;

    @Column()
    res_partner_id: number;

    @Column()
    created_at: Date;

    @Column()
    updated_at: Date;
}