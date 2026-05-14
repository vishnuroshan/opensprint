import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import { Priority } from '@prisma/client';

export class CreateIssueDto {
  @IsString()
  @MinLength(1)
  title!: string;

  @IsOptional()
  @IsString()
  columnId?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(Priority)
  priority?: Priority;
}
