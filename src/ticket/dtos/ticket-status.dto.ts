import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { TicketStatus } from '../schemas/ticket.schema';

export class TicketStatusDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(TicketStatus)
  status: TicketStatus;
}
