import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class VerificationCode{
    @PrimaryGeneratedColumn()
    code_id: number;

    @Column()
    email: string;

    @Column()
    code: string;
}
