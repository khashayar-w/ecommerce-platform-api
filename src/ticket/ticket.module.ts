import { Module } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { PanelTicketController } from './controllers/panel-ticket.controller';
import {
  TicketMessage,
  ticketMessageSchema,
} from './schemas/ticket-message.schema';
import { Ticket, ticketSchema } from './schemas/ticket.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Ticket.name, schema: ticketSchema },
      { name: TicketMessage.name, schema: ticketMessageSchema },
    ]),
  ],
  providers: [TicketService],
  controllers: [PanelTicketController],
})
export class TicketModule {}
