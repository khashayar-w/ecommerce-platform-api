import { ApiProperty } from '@nestjs/swagger';
import { OrderStatus } from '../schemas/order.schema';
import { IsEnum, IsNotEmpty } from 'class-validator';

export class OrderStatusDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(OrderStatus)
  status: OrderStatus;
}
