import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Claim } from './claim.entity';
import { ClaimService } from './claim.service';
import { ClaimController } from './claim.controller';
import { ClaimGrpcController } from './claim.grpc';

@Module({
    imports: [TypeOrmModule.forFeature([Claim])],
    providers: [ClaimService],
    controllers: [ClaimController, ClaimGrpcController],
    exports: [ClaimService],
})
export class ClaimModule { }
