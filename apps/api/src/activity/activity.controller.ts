import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ActivityService } from './activity.service';

@UseGuards(JwtAuthGuard)
@Controller()
export class ActivityController {
  constructor(private readonly activity: ActivityService) {}

  @Get('issues/:issueId/activity')
  findByIssue(@Param('issueId') issueId: string) {
    return this.activity.findByIssue(issueId);
  }
}
