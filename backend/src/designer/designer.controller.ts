import { Controller, Get, Put, Body } from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { ConfigService } from './config.service';

@Controller('designer')
export class DesignerController {
    constructor(private cfg: ConfigService) { }

    @Get('config')
    async getConfig() {
        return this.cfg.getConfig('default');
    }

    @Put('config')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                steps: {
                    type: 'array',
                    items: { type: 'object' }
                }
            }
        }
    })
    async setConfig(@Body() body: any) {
        return this.cfg.setConfig('default', body);
    }
}
