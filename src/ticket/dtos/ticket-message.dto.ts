import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsNotEmpty } from 'class-validator';

export class TicketMessageDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  content?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  ticket: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  image?: string;
}
