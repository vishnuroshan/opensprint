import { IsNumber, IsOptional, IsString } from 'class-validator';

export class MoveIssueDto {
  @IsOptional()
  @IsString()
  columnId!: string | null;

  @IsNumber()
  order!: number;
}
