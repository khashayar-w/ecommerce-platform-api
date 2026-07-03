import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { TicketService } from '../ticket.service';
import { User } from 'src/shared/decorators/user.decoratore';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { NewTicketDto } from '../dtos/new-ticket.dto';
import { TicketMessagePipe } from 'src/shared/pipes/ticket-message.pipe';

@ApiTags('Panel Ticket ')
@UseGuards(JwtGuard)
@ApiBearerAuth()
@Controller('panel/ticket')
export class PanelTicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Post()
  async createNewTicket(
    @Body(TicketMessagePipe) body: NewTicketDto,
    @User() user: string,
  ) {
    const ticket = await this.ticketService.createNewTicket(body.title, user);
    await this.ticketService.createNewTicketMessage(
      {
        content: body.content,
        image: body.image,
        ticket: ticket._id.toString(),
      },
      user,
    );
    return this.ticketService.findOneTicket(ticket._id.toString());
  }
}
