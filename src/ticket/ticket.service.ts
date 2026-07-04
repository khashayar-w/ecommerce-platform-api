import { Injectable, NotFoundException } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Ticket, TicketStatus } from './schemas/ticket.schema';
import { TicketMessage } from './schemas/ticket-message.schema';
import { TicketMessageDto } from './dtos/ticket-message.dto';
import { TicketQueryDto } from './dtos/ticket-query.dto';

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

  async createNewTicketMessage(
    body: TicketMessageDto,
    user: string,
    status?: TicketStatus,
  ) {
    const newTicketMessage = new this.ticketMessageModel({
      ...body,
      user: user,
    });
    await newTicketMessage.save();

    if (status) {
      await this.changeTicketStatus(body.ticket, status);
    }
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
      .populate('user', { firstName: 1, lastName: 1 })
      .sort({ createdAt: 1 })
      .exec();

    return { ticket, messages };
  }

  async findAll(queryParams: TicketQueryDto, selectObject: any = { __v: 0 }) {
    const { title, page = 1, limit = 5, user, sort, status } = queryParams;
    const query: any = {};
    if (title) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (user) {
      query.title = { $regex: title, $options: 'i' };
    }
    if (status) {
      query.status = status;
    }
    const tickets = await this.ticketModel
      .find(query)
      .limit(limit)
      .skip(page - 1)
      .select(selectObject)
      .populate('user', { firstName: 1, lastName: 1 })
      .sort({ createdAt: 1 })
      .exec();
    if (!tickets) {
      return { message: 'Empty Array' };
    }
    const count = await this.ticketModel.countDocuments(query);
    return { tickets, count };
  }

  async changeTicketStatus(id: string, status: TicketStatus) {
    const ticket = await this.ticketModel
      .findOne({ _id: id })
      .select({ __v: 0 })
      .exec();
    if (ticket) {
      ticket.status = status;
      await ticket.save();
    } else {
      throw new NotFoundException();
    }
  }
}
