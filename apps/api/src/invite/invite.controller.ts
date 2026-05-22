import { Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser, type AuthUser } from '../auth/current-user.decorator';
import { InviteService } from './invite.service';

@Controller('invites')
export class InviteController {
  constructor(private readonly invites: InviteService) {}

  @Get(':token')
  preview(@Param('token') token: string) {
    return this.invites.previewInvite(token);
  }

  @Post(':token/accept')
  @UseGuards(JwtAuthGuard)
  accept(@Param('token') token: string, @CurrentUser() user: AuthUser) {
    return this.invites.acceptInvite(token, user.id);
  }
}
