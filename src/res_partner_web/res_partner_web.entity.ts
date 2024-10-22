import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class res_partner_web {
    @PrimaryGeneratedColumn()
    user_id: number;

    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column()
    email: string;

    @Column()
    telephone: string;

    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: ['admin', 'user', 'officer', 'support'],
        default: 'user'
    })
    role: string;

    @Column({ default: true })
    is_active: boolean;

    @Column()
    created_at: Date;

    @Column()
    updated_at: Date;

    @Column()
    vat: string;
}
