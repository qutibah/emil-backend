import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Claim, ClaimStatus } from './claim.entity';
import { CreateClaimDto } from '../dto/create-claim.dto';

@Injectable()
export class ClaimService {
    constructor(
        @InjectRepository(Claim)
        private readonly repo: Repository<Claim>,
    ) { }

    async create(dto: CreateClaimDto): Promise<Claim> {
        const claim = this.repo.create({
            ...dto,
            status: 'open' as ClaimStatus,
        });
        return this.repo.save(claim);
    }

    findAll(): Promise<Claim[]> {
        return this.repo.find({ order: { createdAt: 'DESC' } });
    }

    findOne(id: string): Promise<Claim | null> {
        return this.repo.findOneBy({ id });
    }

    async updateStatus(id: string, status: ClaimStatus): Promise<Claim> {
        const claim = await this.findOne(id);
        if (!claim) throw new NotFoundException('Claim not found');

        const allowed: Record<ClaimStatus, ClaimStatus[]> = {
            open: ['in-review', 'closed'],
            'in-review': ['closed'],
            closed: [],
        };

        if (!allowed[claim.status].includes(status)) {
            throw new Error(`Invalid status transition from ${claim.status} to ${status}`);
        }

        claim.status = status;
        return this.repo.save(claim);
    }

    async delete(id: string): Promise<void> {
        await this.repo.delete(id);
    }
}
