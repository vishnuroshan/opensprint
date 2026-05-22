import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AppController } from './app.controller';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { WorkspaceModule } from './workspace/workspace.module';
import { ProjectModule } from './project/project.module';
import { BoardModule } from './board/board.module';
import { ColumnModule } from './column/column.module';
import { IssueModule } from './issue/issue.module';
import { ActivityModule } from './activity/activity.module';
import { LabelModule } from './label/label.module';
import { CommentModule } from './comment/comment.module';
import { AttachmentModule } from './attachment/attachment.module';
import { InviteModule } from './invite/invite.module';
import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        DATABASE_URL: Joi.string().required(),
        JWT_SECRET: Joi.string().min(16).required(),
        PORT: Joi.number().default(3001),
        CORS_ORIGIN: Joi.string().default('http://localhost:3000'),
      }),
    }),
    PrismaModule,
    AuthModule,
    WorkspaceModule,
    ProjectModule,
    BoardModule,
    ColumnModule,
    IssueModule,
    ActivityModule,
    LabelModule,
    CommentModule,
    AttachmentModule,
    InviteModule,
    NotificationModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
