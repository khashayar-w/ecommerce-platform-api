import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DeleteCartItemDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  cartItem: string;
}
