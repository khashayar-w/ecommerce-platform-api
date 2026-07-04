import { Module } from '@nestjs/common';
import { TicketService } from './ticket.service';
import { PanelTicketController } from './controllers/panel-ticket.controller';
import {
  TicketMessage,
  ticketMessageSchema,
} from './schemas/ticket-message.schema';
import { Ticket, ticketSchema } from './schemas/ticket.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { TicketController } from './controllers/ticket.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Ticket.name, schema: ticketSchema },
      { name: TicketMessage.name, schema: ticketMessageSchema },
    ]),
  ],
  providers: [TicketService],
  controllers: [PanelTicketController, TicketController],
})
export class TicketModule {}
