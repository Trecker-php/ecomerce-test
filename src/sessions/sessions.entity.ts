import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity()
export class Sessions {
    @PrimaryGeneratedColumn()
    session_id: number;

    @Column()
    user_id: number;

    @Column()
    session_token: string;

    @CreateDateColumn()
    created_at: Date;

    @Column()
    expires_at: Date;
}