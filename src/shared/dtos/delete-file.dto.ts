import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class DeleteFileDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  fileName: string;
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  folder?: string;
}
