import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class res_partner_session_web {
    @PrimaryGeneratedColumn()
    session_id: number;

    @Column()
    res_partner_id: number;

    @Column()
    session_token: string;

    @Column()
    odoo_token: string;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    expires_at: Date;
}