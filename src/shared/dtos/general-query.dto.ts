import { IsEnum, IsOptional, IsPositive, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
export enum Sort {
  Title = 'title',
  CreatedAt = 'createdAt',
  UpdatedAt = 'updatedAt',
  LastName = 'lastName',
  Cheap = 'cheap',
  Expensive = 'expensive',
}
export class GeneralQueryDto {
  @ApiPropertyOptional({ type: Number, description: 'Page number' })
  @IsOptional()
  @IsPositive()
  page?: number;

  @ApiPropertyOptional({ type: Number, description: 'Items per page' })
  @IsOptional()
  @IsPositive()
  limit?: number;

  @ApiPropertyOptional({ type: String, description: 'Filter by blog title' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ enum: Sort, description: 'Sorted by' })
  @IsOptional()
  @IsEnum(Sort)
  sort?: Sort;
}
