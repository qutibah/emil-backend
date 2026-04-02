import { Controller, Post, Body, Get, Param, Patch, Delete, Headers } from '@nestjs/common';
import { ClaimService } from './claim.service';
import { CreateClaimDto } from '../dto/create-claim.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Claims')
@Controller('claims')
export class ClaimController {
    constructor(private svc: ClaimService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new insurance claim' })
    @ApiResponse({ status: 201, description: 'Claim successfully created' })
    async create(@Body() dto: CreateClaimDto, @Headers('x-user-id') headerUserId?: string) {
        if (!dto.userId && !headerUserId) throw new Error('Missing userId');
        if (!dto.userId && headerUserId) dto.userId = headerUserId;
        return this.svc.create(dto);
    }

    @Get()
    @ApiOperation({ summary: 'List all claims' })
    getAll() {
        return this.svc.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get claim by ID' })
    getOne(@Param('id') id: string) {
        return this.svc.findOne(id);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update claim status (open → in-review → closed)' })
    updateStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.svc.updateStatus(id, status as any);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a claim' })
    remove(@Param('id') id: string) {
        return this.svc.delete(id);
    }
}
