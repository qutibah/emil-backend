import { Controller, NotFoundException } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { ClaimService } from './claim.service';
import { Claim } from './claim.entity';

@Controller()
export class ClaimGrpcController {
    constructor(private svc: ClaimService) { }

    @GrpcMethod('ClaimService', 'CreateClaim')
    async createClaim(data: any) {
        const claim: Claim = await this.svc.create({
            userId: data.userId,
            policyNumber: data.policyNumber,
            data: data.dataJson ? JSON.parse(data.dataJson) : {},
        });
        return { id: claim.id };
    }

    @GrpcMethod('ClaimService', 'GetClaim')
    async getClaim(data: any) {
        const claim = await this.svc.findOne(data.id);
        if (!claim) throw new NotFoundException(`Claim ${data.id} not found`);

        return {
            id: claim.id,
            userId: claim.userId,
            policyNumber: claim.policyNumber,
            dataJson: JSON.stringify(claim.data || {}),
            status: claim.status,
        };
    }
}
