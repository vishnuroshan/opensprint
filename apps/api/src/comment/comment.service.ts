import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityService } from '../activity/activity.service';
import { NotificationService } from '../notification/notification.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';

const authorSelect = { id: true, name: true, avatarColor: true } as const;

@Injectable()
export class CommentService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activity: ActivityService,
    private readonly notifications: NotificationService,
  ) {}

  async create(issueId: string, dto: CreateCommentDto, authorId: string) {
    const issue = await this.prisma.issue.findUnique({
      where: { id: issueId },
      include: {
        project: { include: { workspace: { select: { id: true } } } },
        assignee: { select: { id: true } },
      },
    });

    const comment = await this.prisma.comment.create({
      data: { issueId, authorId, body: dto.body },
      include: { author: { select: authorSelect } },
    });

    await this.activity.emit('comment_added', { body: dto.body }, issueId, authorId);

    if (issue) {
      const workspaceId = issue.project.workspace.id;
      const projectId = issue.projectId;
      const actorName = comment.author.name;

      // Notify assignee if different from commenter
      if (issue.assigneeId && issue.assigneeId !== authorId) {
        await this.notifications.emit(issue.assigneeId, 'comment_added', {
          issueId,
          issueTitle: issue.title,
          actorName,
          workspaceId,
          projectId,
        });
      }

      // Notify @mentions
      await this.notifications.notifyMentions(
        dto.body,
        authorId,
        issueId,
        issue.title,
        projectId,
        workspaceId,
        actorName,
      );
    }

    return comment;
  }

  findByIssue(issueId: string) {
    return this.prisma.comment.findMany({
      where: { issueId },
      orderBy: { createdAt: 'asc' },
      include: { author: { select: authorSelect } },
    });
  }

  async update(id: string, dto: UpdateCommentDto, requesterId: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('comment not found');
    if (comment.authorId !== requesterId) throw new ForbiddenException();

    return this.prisma.comment.update({ where: { id }, data: { body: dto.body } });
  }

  async remove(id: string, requesterId: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException('comment not found');
    if (comment.authorId !== requesterId) throw new ForbiddenException();

    await this.prisma.comment.delete({ where: { id } });
  }
}
