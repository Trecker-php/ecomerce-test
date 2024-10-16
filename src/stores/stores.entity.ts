import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity()
export class Stores {
    @PrimaryGeneratedColumn()
    store_id: number;

    @Column()
    name_store: string;

    @Column()
    internal_reference: string; 

    @Column()
    slug_store: string;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    updated_at: Date;
}