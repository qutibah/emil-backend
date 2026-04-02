import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateClaimDto {
    @ApiProperty({ example: 'user123', description: 'Unique ID of the user submitting the claim' })
    @IsString()
    userId!: string;

    @ApiProperty({ example: 'POL-001', description: 'Insurance policy number' })
    @IsString()
    policyNumber!: string;

    @ApiProperty({ example: { damage: 'Roof leak due to storm' }, description: 'Claim data payload', required: false })
    @IsOptional()
    @IsObject()
    data?: Record<string, any>;
}
