import { GeneralQueryDto } from 'src/shared/dtos/general-query.dto';
import { TicketStatus } from '../schemas/ticket.schema';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class TicketQueryDto extends GeneralQueryDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  user?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(TicketStatus)
  status?: TicketStatus;
}
