import { Module, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Claim } from './claim/claim.entity';
import { ClaimModule } from './claim/claim.module';
import { DesignerModule } from './designer/designer.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'data.db',
      entities: [Claim],
      synchronize: true, // auto-creates tables (fine for dev)
    }),
    ClaimModule,
    DesignerModule,
  ],
})
export class AppModule implements OnModuleInit {
  constructor(private dataSource: DataSource) { }

  async onModuleInit() {
    // ensure kv table exists
    await this.dataSource.query(`
      CREATE TABLE IF NOT EXISTS kv (
        key TEXT PRIMARY KEY,
        value TEXT
      );
    `);
  }
}
