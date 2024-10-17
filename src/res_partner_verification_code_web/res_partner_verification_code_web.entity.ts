import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class res_partner_verification_code_web{
    @PrimaryGeneratedColumn()
    code_id: number;

    @Column()
    email: string;

    @Column()
    code: string;
}
