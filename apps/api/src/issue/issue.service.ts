import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationService } from '../notification/notification.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { MoveIssueDto } from './dto/move-issue.dto';
import { ListIssuesDto } from './dto/list-issues.dto';
import { Prisma } from '@prisma/client';

const issueIncludes = {
  assignee: { select: { id: true, name: true, avatarColor: true } },
  labels: { include: { label: true } },
  _count: { select: { comments: true } },
} satisfies Prisma.IssueInclude;

@Injectable()
export class IssueService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationService,
  ) {}

  async create(projectId: string, dto: CreateIssueDto) {
    return this.prisma.$transaction(async (tx) => {
      const max = await tx.issue.aggregate({
        where: { projectId },
        _max: { number: true },
      });
      const number = (max._max.number ?? 0) + 1;

      let order = 0;
      if (dto.columnId) {
        const maxOrder = await tx.issue.aggregate({
          where: { columnId: dto.columnId },
          _max: { order: true },
        });
        order = (maxOrder._max.order ?? 0) + 1000;
      }

      return tx.issue.create({
        data: {
          projectId,
          number,
          title: dto.title,
          columnId: dto.columnId,
          description: dto.description,
          priority: dto.priority,
          order,
        },
        include: issueIncludes,
      });
    });
  }

  async findAll(projectId: string, query: ListIssuesDto) {
    const where: Prisma.IssueWhereInput = { projectId };

    if (query.columnId) where.columnId = query.columnId;
    if (query.assigneeId) where.assigneeId = query.assigneeId;
    if (query.labelId) where.labels = { some: { labelId: query.labelId } };

    return this.prisma.issue.findMany({
      where,
      include: issueIncludes,
      orderBy: { order: 'asc' },
    });
  }

  async findOne(id: string) {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
      include: issueIncludes,
    });
    if (!issue) throw new NotFoundException('issue not found');

    return { ...issue, commentCount: issue._count.comments };
  }

  async update(id: string, dto: UpdateIssueDto) {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
      include: { project: { include: { workspace: { select: { id: true } } } } },
    });
    if (!issue) throw new NotFoundException('issue not found');

    const updated = await this.prisma.issue.update({
      where: { id },
      data: {
        ...dto,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : undefined,
      },
      include: {
        ...issueIncludes,
        assignee: { select: { id: true, name: true, avatarColor: true } },
      },
    });

    // Notify new assignee if assigneeId changed
    if (dto.assigneeId && dto.assigneeId !== issue.assigneeId) {
      await this.notifications.emit(dto.assigneeId, 'issue_assigned', {
        issueId: id,
        issueTitle: issue.title,
        actorName: 'someone',
        workspaceId: issue.project.workspace.id,
        projectId: issue.projectId,
      });
    }

    return updated;
  }

  async remove(id: string) {
    const issue = await this.prisma.issue.findUnique({ where: { id } });
    if (!issue) throw new NotFoundException('issue not found');

    await this.prisma.issue.delete({ where: { id } });
  }

  async move(id: string, dto: MoveIssueDto) {
    const issue = await this.prisma.issue.findUnique({ where: { id } });
    if (!issue) throw new NotFoundException('issue not found');

    return this.prisma.issue.update({
      where: { id },
      data: { columnId: dto.columnId, order: dto.order },
    });
  }
}
