import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class res_partner_web {
    @PrimaryGeneratedColumn()
    res_partner_id: number;

    @Column()
    name: string;
    //agregando columnas faltantes: jose
    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column()
    vat: string;

    @Column({
        type: 'enum',
        enum: ['admin', 'user', 'officer', 'support'],
        default: 'user'
    })
    role: string;

    @Column()
    category_id: number;

    @Column()
    street_name: string;

    @Column()
    street_number: number;

    @Column()
    street_number_2: number;

    @Column()
    zip: number;

    @Column()
    phone: string;

    @Column()
    mobile: string;

    @Column()
    email: string;

    @Column()
    username: string;

    @Column()
    password: string;

    @Column()
    odoo_partner_id: number;

    @Column()
    cfdi_usage: string;
  

    @Column()
    l10n_mx_edi_fiscal_regime: string;

    @CreateDateColumn()
    created_at: Date;

    @CreateDateColumn()
    updated_at: Date;

    @Column()
    is_active: boolean;
}
