import {
  Body,
  Controller,
  Delete,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ColumnService } from './column.service';
import { CreateColumnDto } from './dto/create-column.dto';
import { UpdateColumnDto } from './dto/update-column.dto';
import { ReorderColumnsDto } from './dto/reorder-columns.dto';

@UseGuards(JwtAuthGuard)
@Controller()
export class ColumnController {
  constructor(private readonly columns: ColumnService) {}

  @Post('boards/:boardId/columns')
  create(@Param('boardId') boardId: string, @Body() dto: CreateColumnDto) {
    return this.columns.create(boardId, dto);
  }

  @Post('boards/:boardId/columns/reorder')
  reorder(@Param('boardId') boardId: string, @Body() dto: ReorderColumnsDto) {
    return this.columns.reorder(boardId, dto);
  }

  @Patch('columns/:id')
  update(@Param('id') id: string, @Body() dto: UpdateColumnDto) {
    return this.columns.update(id, dto);
  }

  @Delete('columns/:id')
  remove(@Param('id') id: string) {
    return this.columns.remove(id);
  }
}
