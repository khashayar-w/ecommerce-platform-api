import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional } from 'class-validator';

export class UploadFilesDto {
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
