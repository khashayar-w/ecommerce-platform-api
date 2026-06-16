import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class SeoDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  url: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  seoTitle: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  seoDescription: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  h1?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  content?: string;
}
