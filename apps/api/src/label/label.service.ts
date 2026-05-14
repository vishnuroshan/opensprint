import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityService } from '../activity/activity.service';
import { CreateLabelDto } from './dto/create-label.dto';
import { UpdateLabelDto } from './dto/update-label.dto';

@Injectable()
export class LabelService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly activity: ActivityService,
  ) {}

  async create(projectId: string, dto: CreateLabelDto) {
    const existing = await this.prisma.label.findUnique({
      where: { projectId_name: { projectId, name: dto.name } },
    });
    if (existing) throw new ConflictException('label name already exists in project');

    return this.prisma.label.create({
      data: { projectId, name: dto.name, ...(dto.color ? { color: dto.color } : {}) },
    });
  }

  findByProject(projectId: string) {
    return this.prisma.label.findMany({ where: { projectId } });
  }

  async update(id: string, dto: UpdateLabelDto) {
    const label = await this.prisma.label.findUnique({ where: { id } });
    if (!label) throw new NotFoundException('label not found');

    return this.prisma.label.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const label = await this.prisma.label.findUnique({ where: { id } });
    if (!label) throw new NotFoundException('label not found');

    await this.prisma.label.delete({ where: { id } });
  }

  async assignToIssue(issueId: string, labelId: string, actorId: string) {
    const existing = await this.prisma.issueLabel.findUnique({
      where: { issueId_labelId: { issueId, labelId } },
    });
    if (existing) throw new ConflictException('label already assigned to issue');

    const issueLabel = await this.prisma.issueLabel.create({
      data: { issueId, labelId },
    });

    await this.activity.emit('label_added', { labelId }, issueId, actorId);

    return issueLabel;
  }

  async removeFromIssue(issueId: string, labelId: string, actorId: string) {
    await this.prisma.issueLabel.delete({
      where: { issueId_labelId: { issueId, labelId } },
    });

    await this.activity.emit('label_removed', { labelId }, issueId, actorId);
  }
}
