import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private readonly prisma: PrismaService) {}

  async emit(
    type: string,
    payload: Record<string, unknown>,
    issueId: string,
    actorId: string,
  ): Promise<void> {
    await this.prisma.activity.create({
      data: { type, payload: payload as Prisma.InputJsonValue, issueId, actorId },
    });
  }

  findByIssue(issueId: string) {
    return this.prisma.activity.findMany({
      where: { issueId },
      orderBy: { createdAt: 'asc' },
      include: {
        actor: { select: { id: true, name: true, avatarColor: true } },
      },
    });
  }
}
