import { IsOptional, IsPositive, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BlogQueryDto {
  @ApiPropertyOptional({ type: Number, description: 'Page number' })
  @IsOptional()
  @IsPositive()
  page: number;

  @ApiPropertyOptional({ type: Number, description: 'Items per page' })
  @IsOptional()
  @IsPositive()
  limit: number;

  @ApiPropertyOptional({ type: String, description: 'Filter by blog title' })
  @IsOptional()
  @IsString()
  title: string;
}
