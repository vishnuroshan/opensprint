import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BoardService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
      include: {
        columns: {
          orderBy: { order: 'asc' },
          include: {
            issues: {
              orderBy: { order: 'asc' },
              select: {
                id: true,
                number: true,
                title: true,
                status: true,
                priority: true,
                order: true,
                dueDate: true,
                assigneeId: true,
                assignee: {
                  select: {
                    id: true,
                    name: true,
                    avatarColor: true,
                  },
                },
                labels: {
                  include: {
                    label: {
                      select: {
                        id: true,
                        name: true,
                        color: true,
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!board) throw new NotFoundException('board not found');

    return board;
  }
}
