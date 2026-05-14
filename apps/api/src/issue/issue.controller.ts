import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IssueService } from './issue.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { MoveIssueDto } from './dto/move-issue.dto';
import { ListIssuesDto } from './dto/list-issues.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class IssueController {
  constructor(private readonly issues: IssueService) {}

  @Post('projects/:projectId/issues')
  create(@Param('projectId') projectId: string, @Body() dto: CreateIssueDto) {
    return this.issues.create(projectId, dto);
  }

  @Get('projects/:projectId/issues')
  findAll(@Param('projectId') projectId: string, @Query() query: ListIssuesDto) {
    return this.issues.findAll(projectId, query);
  }

  @Get('issues/:id')
  findOne(@Param('id') id: string) {
    return this.issues.findOne(id);
  }

  @Patch('issues/:id')
  update(@Param('id') id: string, @Body() dto: UpdateIssueDto) {
    return this.issues.update(id, dto);
  }

  @Delete('issues/:id')
  remove(@Param('id') id: string) {
    return this.issues.remove(id);
  }

  @Patch('issues/:id/move')
  move(@Param('id') id: string, @Body() dto: MoveIssueDto) {
    return this.issues.move(id, dto);
  }
}
