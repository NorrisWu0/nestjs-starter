import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ZodResponse } from 'nestjs-zod';
import { LivenessResponseDto, ReadinessResponseDto } from './app.dto';
import { AppService } from './app.service';

@ApiTags('system')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @ApiOperation({ summary: 'Service status' })
  @Get()
  getStatus(): string {
    return this.appService.getStatus();
  }

  @ApiOperation({ summary: 'Liveness check' })
  @ZodResponse({ type: LivenessResponseDto })
  @Get('healthz')
  healthz() {
    return { status: 'ok' as const };
  }

  @ApiOperation({ summary: 'Readiness check' })
  @ZodResponse({ type: ReadinessResponseDto })
  @Get('readyz')
  async readyz() {
    const result = await this.appService.checkReadiness();
    if (result.status !== 'ok') {
      throw new ServiceUnavailableException(result);
    }
    return result;
  }
}
