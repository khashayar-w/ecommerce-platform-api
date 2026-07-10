import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TicketService } from '../ticket.service';
import { User } from 'src/shared/decorators/user.decoratore';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from 'src/shared/guards/jwt.guard';
import { NewTicketDto } from '../dtos/new-ticket.dto';
import { TicketMessagePipe } from 'src/shared/pipes/ticket-message.pipe';
import { BodyIdPipe } from 'src/shared/pipes/body-id.pipe';
import { TicketQueryDto } from '../dtos/ticket-query.dto';
import { TicketMessageDto } from '../dtos/ticket-message.dto';
import { TicketStatus } from '../schemas/ticket.schema';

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

  @Get()
  findAll(@Query() queryParams: TicketQueryDto) {
    return this.ticketService.findAll(queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ticketService.findOneTicket(id);
  }

  @Post('message')
  createTicketMessage(
    @Body(TicketMessagePipe, new BodyIdPipe(['ticket'])) body: TicketMessageDto,
    @User() user: string,
  ) {
    return this.ticketService.createNewTicketMessage(
      body,
      user,
      TicketStatus.Pending,
    );
  }
}
