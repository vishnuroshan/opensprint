import { Injectable, NotFoundException } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { PrismaService } from '../prisma/prisma.service';

export interface MulterFile {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
  buffer?: Buffer;
}

@Injectable()
export class AttachmentService {
  constructor(private readonly prisma: PrismaService) {}

  create(issueId: string, uploadedById: string, file: MulterFile) {
    return this.prisma.attachment.create({
      data: {
        issueId,
        uploadedById,
        filename: file.originalname,
        url: `/uploads/${file.filename}`,
        size: file.size,
        mimeType: file.mimetype,
      },
    });
  }

  findByIssue(issueId: string) {
    return this.prisma.attachment.findMany({
      where: { issueId },
      include: {
        uploadedBy: { select: { id: true, name: true, avatarColor: true } },
      },
    });
  }

  async remove(id: string) {
    const attachment = await this.prisma.attachment.findUnique({ where: { id } });
    if (!attachment) throw new NotFoundException('attachment not found');

    await this.prisma.attachment.delete({ where: { id } });

    const filename = attachment.url.replace('/uploads/', '');
    const filePath = join(process.cwd(), 'uploads', filename);
    await unlink(filePath).catch(() => undefined);
  }
}
