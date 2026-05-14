import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

@Injectable()
export class ProjectService {
  constructor(private readonly prisma: PrismaService) {}

  async create(workspaceId: string, dto: CreateProjectDto) {
    const slug = slugify(dto.name);

    const existing = await this.prisma.project.findUnique({
      where: { workspaceId_slug: { workspaceId, slug } },
    });
    if (existing) throw new ConflictException('project slug already taken in this workspace');

    return this.prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: { workspaceId, name: dto.name, slug, icon: dto.icon ?? 'cube' },
      });
      await tx.board.create({ data: { projectId: project.id, name: 'Board' } });
      return tx.project.findUniqueOrThrow({ where: { id: project.id }, include: { board: true } });
    });
  }

  async findAll(workspaceId: string) {
    return this.prisma.project.findMany({
      where: { workspaceId },
      include: { board: { select: { id: true } } },
    });
  }

  async findBySlug(workspaceId: string, slug: string) {
    const project = await this.prisma.project.findUnique({
      where: { workspaceId_slug: { workspaceId, slug } },
    });
    if (!project) throw new NotFoundException('project not found');
    return project;
  }

  async update(workspaceId: string, id: string, dto: UpdateProjectDto) {
    const project = await this.prisma.project.findFirst({ where: { id, workspaceId } });
    if (!project) throw new NotFoundException('project not found');
    return this.prisma.project.update({ where: { id }, data: dto });
  }

  async remove(workspaceId: string, id: string) {
    const project = await this.prisma.project.findFirst({ where: { id, workspaceId } });
    if (!project) throw new NotFoundException('project not found');
    await this.prisma.project.delete({ where: { id } });
  }
}
