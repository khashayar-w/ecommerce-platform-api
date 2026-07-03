import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Ticket, TicketStatus } from './schemas/ticket.schema';
import { TicketMessage } from './schemas/ticket-message.schema';
import { TicketMessageDto } from './dtos/ticket-message.dto';

@Injectable()
export class TicketService {
  constructor(
    @InjectModel(Ticket.name) private readonly ticketModel: Model<Ticket>,
    @InjectModel(TicketMessage.name)
    private readonly ticketMessageModel: Model<TicketMessage>,
  ) {}

  async createNewTicket(title: string, user: string) {
    const newTicket = new this.ticketModel({
      title: title,
      user: user,
      status: TicketStatus.Pending,
    });
    await newTicket.save();
    return newTicket;
  }

  async createNewTicketMessage(body: TicketMessageDto, user: string) {
    const newTicketMessage = new this.ticketMessageModel({
      ...body,
      user: user,
    });
    await newTicketMessage.save();
    return newTicketMessage;
  }

  async findOneTicket(id: string) {
    const ticket = await this.ticketModel
      .findOne({ _id: id })
      .populate('user', { firstName: 1, lastName: 1 })
      .exec();
    if (!ticket) {
      throw new NotFoundException();
    }
    const messages = await this.ticketMessageModel
      .find({ ticket: ticket._id.toString() })
      .populate('user', { firstName: 1, lastname: 1 })
      .sort({ createdAt: 1 })
      .exec();

    return { ticket, messages };
  }
}
