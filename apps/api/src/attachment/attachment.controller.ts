import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { AttachmentService, MulterFile } from './attachment.service';

// eslint-disable-next-line @typescript-eslint/no-require-imports
const multer = require('multer') as {
  diskStorage: (opts: {
    destination: string;
    filename: (
      req: unknown,
      file: MulterFile,
      cb: (err: Error | null, name: string) => void,
    ) => void;
  }) => unknown;
};

const uploadDir = join(process.cwd(), 'uploads');
if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });

@UseGuards(JwtAuthGuard)
@Controller()
export class AttachmentController {
  constructor(private readonly attachments: AttachmentService) {}

  @Post('issues/:issueId/attachments')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: multer.diskStorage({
        destination: uploadDir,
        filename: (_req: unknown, file: MulterFile, cb: (err: Error | null, name: string) => void) => {
          const sanitized = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
          cb(null, `${Date.now()}-${sanitized}`);
        },
      }),
    }),
  )
  create(
    @Param('issueId') issueId: string,
    @UploadedFile() file: MulterFile,
    @CurrentUser() user: AuthUser,
  ) {
    return this.attachments.create(issueId, user.id, file);
  }

  @Get('issues/:issueId/attachments')
  findByIssue(@Param('issueId') issueId: string) {
    return this.attachments.findByIssue(issueId);
  }

  @Delete('attachments/:id')
  remove(@Param('id') id: string) {
    return this.attachments.remove(id);
  }
}
