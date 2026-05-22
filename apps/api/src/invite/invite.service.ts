import {
  ForbiddenException,
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { WorkspaceRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InviteService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  async createInvite(requesterId: string, workspaceId: string) {
    const member = await this.prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId, userId: requesterId } },
    });
    if (!member) throw new NotFoundException('workspace not found');
    if (member.role !== WorkspaceRole.OWNER) throw new ForbiddenException('owner access required');

    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const invite = await this.prisma.workspaceInvite.create({
      data: { workspaceId, createdById: requesterId, expiresAt },
    });

    const appUrl = this.config.get<string>('CORS_ORIGIN', 'http://localhost:3000');
    return { token: invite.token, url: `${appUrl}/invite/${invite.token}` };
  }

  async previewInvite(token: string) {
    const invite = await this.prisma.workspaceInvite.findUnique({
      where: { token },
      include: {
        workspace: true,
        createdBy: { select: { name: true } },
      },
    });
    this.assertValid(invite);

    return {
      workspaceName: invite!.workspace.name,
      inviterName: invite!.createdBy.name,
      role: invite!.role,
    };
  }

  async acceptInvite(token: string, userId: string) {
    const invite = await this.prisma.workspaceInvite.findUnique({
      where: { token },
      include: { workspace: true },
    });
    this.assertValid(invite);

    const workspaceId = invite!.workspaceId;

    const existing = await this.prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId, userId } },
    });

    if (!existing) {
      await this.prisma.workspaceMember.create({
        data: { workspaceId, userId, role: WorkspaceRole.MEMBER },
      });
    }

    await this.prisma.workspaceInvite.update({
      where: { token },
      data: { usedAt: new Date() },
    });

    return invite!.workspace;
  }

  private assertValid(invite: { expiresAt: Date; usedAt: Date | null } | null) {
    if (!invite) throw new NotFoundException('invite not found');
    if (invite.usedAt || invite.expiresAt < new Date()) {
      throw new GoneException('invite has expired or already been used');
    }
  }
}
