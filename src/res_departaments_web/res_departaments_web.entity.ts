import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity()
export class res_departaments_web {
    @PrimaryGeneratedColumn()
    departament_id: number;

    @Column()
    name_departament: string;

    @Column()
    email: string;

    @Column()
    slug_departament: string;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    updated_at: Date;
}