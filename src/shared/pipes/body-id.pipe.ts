import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
import { TicketMessageDto } from 'src/ticket/dtos/ticket-message.dto';
import { isValidObjectId } from 'mongoose';
@Injectable()
export class BodyIdPipe implements PipeTransform {
  transform(value: TicketMessageDto, metadata: ArgumentMetadata) {
    if (metadata.type == 'body') {
      if (!isValidObjectId(value.ticket)) {
        throw new BadRequestException('فرمت صحیح نیست');
      }
      return value;
    }
    return value;
  }
}
