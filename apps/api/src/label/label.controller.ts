import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, AuthUser } from '../auth/current-user.decorator';
import { LabelService } from './label.service';
import { CreateLabelDto } from './dto/create-label.dto';
import { UpdateLabelDto } from './dto/update-label.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class LabelController {
  constructor(private readonly labels: LabelService) {}

  @Post('projects/:projectId/labels')
  create(
    @Param('projectId') projectId: string,
    @Body() dto: CreateLabelDto,
  ) {
    return this.labels.create(projectId, dto);
  }

  @Get('projects/:projectId/labels')
  findByProject(@Param('projectId') projectId: string) {
    return this.labels.findByProject(projectId);
  }

  @Patch('labels/:id')
  update(@Param('id') id: string, @Body() dto: UpdateLabelDto) {
    return this.labels.update(id, dto);
  }

  @Delete('labels/:id')
  remove(@Param('id') id: string) {
    return this.labels.remove(id);
  }

  @Post('issues/:issueId/labels/:labelId')
  assignToIssue(
    @Param('issueId') issueId: string,
    @Param('labelId') labelId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.labels.assignToIssue(issueId, labelId, user.id);
  }

  @Delete('issues/:issueId/labels/:labelId')
  removeFromIssue(
    @Param('issueId') issueId: string,
    @Param('labelId') labelId: string,
    @CurrentUser() user: AuthUser,
  ) {
    return this.labels.removeFromIssue(issueId, labelId, user.id);
  }
}
