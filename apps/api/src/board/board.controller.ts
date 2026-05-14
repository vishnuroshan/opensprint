import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BoardService } from './board.service';

@Controller('boards')
@UseGuards(JwtAuthGuard)
export class BoardController {
  constructor(private readonly boards: BoardService) {}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.boards.findById(id);
  }
}
