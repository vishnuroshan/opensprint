import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

export type NotificationType =
  | 'issue_assigned'
  | 'comment_added'
  | 'mention';

export interface NotificationPayload {
  issueId: string;
  issueTitle: string;
  actorName: string;
  workspaceId: string;
  projectId: string;
}

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async emit(
    userId: string,
    type: NotificationType,
    payload: NotificationPayload,
  ) {
    await this.prisma.notification.create({
      data: { userId, type, payload: payload as object },
    });
  }

  async findForUser(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  async unreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, read: false },
    });
    return { count };
  }

  async markRead(id: string, userId: string) {
    return this.prisma.notification.updateMany({
      where: { id, userId },
      data: { read: true },
    });
  }

  async markAllRead(userId: string) {
    await this.prisma.notification.updateMany({
      where: { userId, read: false },
      data: { read: true },
    });
  }

  // Parse @name mentions in comment body and notify matched workspace members.
  async notifyMentions(
    body: string,
    actorId: string,
    issueId: string,
    issueTitle: string,
    projectId: string,
    workspaceId: string,
    actorName: string,
  ) {
    const mentionedNames = [...body.matchAll(/@([\w\s]+?)(?=\s|$|[^\w\s])/g)].map(
      (m) => m[1].trim(),
    );
    if (!mentionedNames.length) return;

    const members = await this.prisma.workspaceMember.findMany({
      where: { workspaceId },
      include: { user: { select: { id: true, name: true } } },
    });

    const lowerNames = mentionedNames.map((n) => n.toLowerCase());
    const targets = members
      .filter(
        (m) =>
          m.userId !== actorId &&
          lowerNames.some((n) => m.user.name.toLowerCase().startsWith(n)),
      )
      .map((m) => m.userId);

    const payload: NotificationPayload = {
      issueId,
      issueTitle,
      actorName,
      workspaceId,
      projectId,
    };

    await Promise.all(
      [...new Set(targets)].map((uid) => this.emit(uid, 'mention', payload)),
    );
  }
}
