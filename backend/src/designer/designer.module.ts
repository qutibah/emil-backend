import { Module } from '@nestjs/common';
import { ConfigService } from './config.service';
import { DesignerController } from './designer.controller';

@Module({
    providers: [ConfigService],
    controllers: [DesignerController],
    exports: [ConfigService],
})
export class DesignerModule { }
