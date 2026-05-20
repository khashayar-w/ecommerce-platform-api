import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UploadFileDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  folder?: string;
  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  height?: number;
  @ApiPropertyOptional()
  @IsNumber()
  @IsOptional()
  width?: number;
}
