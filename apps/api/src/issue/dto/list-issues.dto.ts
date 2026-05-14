import { IsOptional, IsString } from 'class-validator';

export class ListIssuesDto {
  @IsOptional()
  @IsString()
  columnId?: string;

  @IsOptional()
  @IsString()
  assigneeId?: string;

  @IsOptional()
  @IsString()
  labelId?: string;
}
