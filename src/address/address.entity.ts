import { Entity, Column, PrimaryGeneratedColumn, Table } from "typeorm";

@Entity()
export class Address{

    @PrimaryGeneratedColumn()
    address_id: number;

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
    user_id: number;

    @Column()
    created_at: Date;

    @Column()
    updated_at: Date;
}