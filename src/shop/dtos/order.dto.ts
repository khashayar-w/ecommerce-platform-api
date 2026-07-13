import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  cartId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  shippingId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  addressId: string;
}
