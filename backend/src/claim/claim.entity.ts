import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export type ClaimStatus = 'open' | 'in-review' | 'closed';

@Entity()
export class Claim {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    userId!: string;

    @Column()
    policyNumber!: string;

    @Column('simple-json', { nullable: true })
    data!: Record<string, any>;

    @Column({ type: 'varchar', default: 'open' })
    status!: ClaimStatus;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
