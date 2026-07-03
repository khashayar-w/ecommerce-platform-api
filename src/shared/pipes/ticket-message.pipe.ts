import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { NewTicketDto } from 'src/ticket/dtos/new-ticket.dto';

@Injectable()
export class TicketMessagePipe implements PipeTransform {
  transform(value: NewTicketDto, metadata: ArgumentMetadata) {
    if (!value.content && !value.image) {
      throw new BadRequestException(
        "At least one of 'content' or 'image' must be provided for a ticket message.",
      );
    }
    return value;
  }
}
