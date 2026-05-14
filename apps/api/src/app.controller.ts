import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

interface HealthResponse {
  status: string;
  version: string;
  db: string;
}

@Controller()
export class AppController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async health(): Promise<HealthResponse> {
    await this.prisma.$queryRaw`SELECT 1`;
    return { status: 'ok', version: '0.14.2', db: 'connected' };
  }
}
