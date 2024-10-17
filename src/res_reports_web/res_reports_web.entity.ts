import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity()
export class res_reports_web {
    @PrimaryGeneratedColumn()
    report_id: number;

    @Column()
    name_store: string;

    @Column()
    name_departament: string;

    @Column()
    email_departament: string;

    @Column()
    user_name: string;

    @Column()
    user_email: string;

    @Column()
    user_phone: string;

    @Column()
    report_title: string;

    @Column()
    report_message: string;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    updated_at: Date;
}