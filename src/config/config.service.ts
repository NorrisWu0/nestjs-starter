import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';
import { AppConfig } from './config.schema';

@Injectable()
export class ConfigService {
  constructor(private readonly config: NestConfigService<AppConfig, true>) {}

  get system() {
    return this.config.get('system', { infer: true });
  }

  get database() {
    return this.config.get('database', { infer: true });
  }
}
