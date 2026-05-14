import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateColumnDto } from './dto/create-column.dto';
import { UpdateColumnDto } from './dto/update-column.dto';
import { ReorderColumnsDto } from './dto/reorder-columns.dto';

@Injectable()
export class ColumnService {
  constructor(private readonly prisma: PrismaService) {}

  async create(boardId: string, dto: CreateColumnDto) {
    const aggregate = await this.prisma.column.aggregate({
      where: { boardId },
      _max: { order: true },
    });

    const nextOrder = (aggregate._max.order ?? 0) + 1;

    return this.prisma.column.create({
      data: { boardId, name: dto.name, order: nextOrder },
    });
  }

  async update(id: string, dto: UpdateColumnDto) {
    const column = await this.prisma.column.findUnique({ where: { id } });
    if (!column) throw new NotFoundException('column not found');

    return this.prisma.column.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const column = await this.prisma.column.findUnique({ where: { id } });
    if (!column) throw new NotFoundException('column not found');

    return this.prisma.$transaction(async (tx) => {
      await tx.issue.updateMany({
        where: { columnId: id },
        data: { columnId: null },
      });
      await tx.column.delete({ where: { id } });
    });
  }

  async reorder(boardId: string, dto: ReorderColumnsDto) {
    const updates = dto.columnIds.map((columnId, index) =>
      this.prisma.column.update({
        where: { id: columnId },
        data: { order: index + 1 },
      }),
    );

    return this.prisma.$transaction(updates);
  }
}
