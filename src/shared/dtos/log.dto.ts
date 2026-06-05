import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, isString, IsString } from 'class-validator';
import { LogType } from '../schemas/log.schema';

export class LogDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  content: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  url: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(LogType)
  type: LogType;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  user?: string;
}
