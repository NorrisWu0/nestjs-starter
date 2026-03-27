import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { ConfigService } from '../config/config.service';
import * as schema from './schema';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  readonly db: NodePgDatabase<typeof schema>;
  private readonly pool: Pool;

  constructor(config: ConfigService) {
    this.pool = new Pool({ connectionString: config.database.url });
    this.db = drizzle(this.pool, { schema });
  }

  async onModuleInit() {
    this.logger.log('Database pool initialized');
  }

  async getReadiness(): Promise<boolean> {
    const client = await this.pool.connect().catch(() => null);
    if (!client) return false;
    client.release();
    return true;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
