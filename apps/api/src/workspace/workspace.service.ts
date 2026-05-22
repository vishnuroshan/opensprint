import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { WorkspaceRole } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { AddMemberDto } from './dto/add-member.dto';

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

@Injectable()
export class WorkspaceService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateWorkspaceDto) {
    const slug = slugify(dto.name);

    const existing = await this.prisma.workspace.findUnique({ where: { slug } });
    if (existing) throw new ConflictException('workspace slug already taken');

    return this.prisma.$transaction(async (tx) => {
      const workspace = await tx.workspace.create({
        data: { name: dto.name, slug },
      });
      await tx.workspaceMember.create({
        data: { workspaceId: workspace.id, userId, role: WorkspaceRole.OWNER },
      });
      return workspace;
    });
  }

  async findAll(userId: string) {
    const memberships = await this.prisma.workspaceMember.findMany({
      where: { userId },
      include: {
        workspace: {
          include: { _count: { select: { members: true } } },
        },
      },
    });

    return memberships.map((m) => ({
      ...m.workspace,
      membersCount: m.workspace._count.members,
    }));
  }

  async findBySlug(userId: string, slug: string) {
    const workspace = await this.prisma.workspace.findUnique({ where: { slug } });
    if (!workspace) throw new NotFoundException('workspace not found');

    const member = await this.prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId: workspace.id, userId } },
    });
    if (!member) throw new NotFoundException('workspace not found');

    return workspace;
  }

  async update(userId: string, id: string, dto: UpdateWorkspaceDto) {
    await this.requireOwner(userId, id);
    return this.prisma.workspace.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.requireOwner(userId, id);
    await this.prisma.workspace.delete({ where: { id } });
  }

  async listMembers(id: string) {
    return this.prisma.workspaceMember.findMany({
      where: { workspaceId: id },
      select: {
        id: true,
        userId: true,
        role: true,
        joinedAt: true,
        user: { select: { id: true, name: true, email: true, avatarColor: true } },
      },
    });
  }

  async addMember(userId: string, workspaceId: string, dto: AddMemberDto) {
    await this.requireOwner(userId, workspaceId);

    const target = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!target) throw new NotFoundException('user not found');

    const existing = await this.prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId, userId: target.id } },
    });
    if (existing) throw new ConflictException('user is already a member');

    return this.prisma.workspaceMember.create({
      data: { workspaceId, userId: target.id, role: WorkspaceRole.MEMBER },
    });
  }

  async removeMember(userId: string, workspaceId: string, targetUserId: string) {
    await this.requireOwner(userId, workspaceId);
    await this.prisma.workspaceMember.delete({
      where: { workspaceId_userId: { workspaceId, userId: targetUserId } },
    });
  }

  private async requireOwner(userId: string, workspaceId: string): Promise<void> {
    const member = await this.prisma.workspaceMember.findUnique({
      where: { workspaceId_userId: { workspaceId, userId } },
    });
    if (!member) throw new NotFoundException('workspace not found');
    if (member.role !== WorkspaceRole.OWNER) throw new ForbiddenException('owner access required');
  }
}
