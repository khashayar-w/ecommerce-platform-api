import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Ticket } from './ticket.schema';
import { User } from 'src/entities/user.entity';

@Schema({ timestamps: true })
export class TicketMessage extends Document {
  @Prop()
  content: string;
  @Prop({
    type: Types.ObjectId,
    ref: Ticket.name,
    required: true,
  })
  ticket: Ticket;
  @Prop({
    type: Types.ObjectId,
    ref: User.name,
    required: true,
  })
  user: User;

  @Prop()
  image: string;
}

export const ticketMessageSchema = SchemaFactory.createForClass(TicketMessage);
