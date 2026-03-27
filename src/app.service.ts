import { Injectable } from '@nestjs/common';
import { ReadinessResponse } from './app.dto';
import { ConfigService } from './config/config.service';
import { DatabaseService } from './database/database.service';

@Injectable()
export class AppService {
  constructor(
    private readonly config: ConfigService,
    private readonly database: DatabaseService,
  ) {}

  getStatus(): string {
    const { port, nodeEnv } = this.config.system;
    return `Service is running at ${port} in ${nodeEnv} environment`;
  }

  async checkReadiness(): Promise<ReadinessResponse> {
    const dbReady = await this.database.getReadiness();
    return {
      status: dbReady ? 'ok' : 'error',
      database: dbReady ? 'ok' : 'unreachable',
    };
  }
}
